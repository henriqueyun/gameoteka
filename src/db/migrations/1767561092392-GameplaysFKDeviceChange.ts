import { MigrationInterface, QueryRunner } from "typeorm";

export class GameplaysFKDeviceChange1767561092392 implements MigrationInterface {
    name = 'GameplaysFKDeviceChange1767561092392'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "device"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "device" character varying`);
    }

}
