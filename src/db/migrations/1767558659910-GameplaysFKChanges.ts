import { MigrationInterface, QueryRunner } from "typeorm";

export class GameplaysFKChanges1767558659910 implements MigrationInterface {
    name = 'GameplaysFKChanges1767558659910'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "backlogGame"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "device"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "device" character varying`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "backlogGame" character varying NOT NULL`);
    }

}
