import { MigrationInterface, QueryRunner } from "typeorm";

export class BacklogMoreFields1769129738701 implements MigrationInterface {
    name = 'BacklogMoreFields1769129738701'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD "genre" character varying`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD "subGenre" character varying`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD "howLongToBeat" character varying`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD "players" character varying`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_968ba0de757a08c6c03501f3518"`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "backlogGameUuid" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_968ba0de757a08c6c03501f3518" FOREIGN KEY ("backlogGameUuid") REFERENCES "backlog_game"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_968ba0de757a08c6c03501f3518"`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "backlogGameUuid" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_968ba0de757a08c6c03501f3518" FOREIGN KEY ("backlogGameUuid") REFERENCES "backlog_game"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP COLUMN "players"`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP COLUMN "howLongToBeat"`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP COLUMN "subGenre"`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP COLUMN "genre"`);
    }

}
