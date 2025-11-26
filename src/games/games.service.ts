import { HttpException, Injectable } from '@nestjs/common';

import axios from 'axios';

const authForIGDB = async () => {

  const response = await axios({
    method: 'POST',
    url: process.env.TWITCH_AUTH_URL,
  })

  if (!response?.data?.access_token) {
    throw new HttpException('Não foi possível autenticar o usuário', 400)
  }

  return response.data
}

@Injectable()
export class GamesService {
  async findOneById(id: number) {
    const { access_token } = await authForIGDB()
    const response = await axios({
      url: `${process.env.IGDB_API_URL}/games`,
      method: 'POST',
      data: `fields *; where id = ${id};`,
      headers: {
        Authorization: `Bearer ${access_token}`,
        'Client-ID': process.env.TWITCH_CLIENT_ID,
      },
    })
    return response.data;
  }

    async findByName(name: string) {
    const { access_token } = await authForIGDB()
    const response = await axios({
      url: `${process.env.IGDB_API_URL}/games`,
      method: 'POST',
      data: `fields *; search "${name}"; limit 20;`,
      headers: {
        Authorization: `Bearer ${access_token}`,
        'Client-ID': process.env.TWITCH_CLIENT_ID,
      },
    })
    return response.data;
  }
}
