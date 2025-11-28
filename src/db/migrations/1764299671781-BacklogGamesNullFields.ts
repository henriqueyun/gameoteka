import { MigrationInterface, QueryRunner } from "typeorm";

export class BacklogGamesNullFields1764299671781 implements MigrationInterface {
    name = 'BacklogGamesNullFields1764299671781'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "order" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "order" SET NOT NULL`);
    }

}
