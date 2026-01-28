import { MigrationInterface, QueryRunner } from "typeorm";

export class BacklogGame1769153659376 implements MigrationInterface {
    name = 'BacklogGame1769153659376'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD "game" character varying`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "igdb_id" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "igdb_id" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP COLUMN "game"`);
    }

}
