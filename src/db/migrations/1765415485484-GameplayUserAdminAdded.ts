import { MigrationInterface, QueryRunner } from "typeorm";

export class GameplayUserAdminAdded1765415485484 implements MigrationInterface {
    name = 'GameplayUserAdminAdded1765415485484'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "user" character varying NOT NULL DEFAULT 'admin'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "user"`);
    }

}
