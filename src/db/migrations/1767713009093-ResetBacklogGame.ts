import { MigrationInterface, QueryRunner } from "typeorm";

export class ResetBacklogGame1767713009093 implements MigrationInterface {
    name = 'ResetBacklogGame1767713009093'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP COLUMN "user"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "user"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "user" character varying NOT NULL DEFAULT 'admin'`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD "user" character varying NOT NULL DEFAULT 'admin'`);
    }

}
