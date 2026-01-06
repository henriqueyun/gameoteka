import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedUserBacklogGame1767713152469 implements MigrationInterface {
    name = 'AddedUserBacklogGame1767713152469'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD "userUuid" uuid`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD CONSTRAINT "FK_ab2582a374b3e0b20daccb2348a" FOREIGN KEY ("userUuid") REFERENCES "user"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP CONSTRAINT "FK_ab2582a374b3e0b20daccb2348a"`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP COLUMN "userUuid"`);
    }

}
