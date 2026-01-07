import { MigrationInterface, QueryRunner } from "typeorm";

export class CleaninMVP1767745685055 implements MigrationInterface {
    name = 'CleaninMVP1767745685055'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_968ba0de757a08c6c03501f3518"`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "backlogGameUuid" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_968ba0de757a08c6c03501f3518" FOREIGN KEY ("backlogGameUuid") REFERENCES "backlog_game"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_968ba0de757a08c6c03501f3518"`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "backlogGameUuid" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_968ba0de757a08c6c03501f3518" FOREIGN KEY ("backlogGameUuid") REFERENCES "backlog_game"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
