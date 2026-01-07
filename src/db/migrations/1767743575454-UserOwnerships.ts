import { MigrationInterface, QueryRunner } from "typeorm";

export class UserOwnerships1767743575454 implements MigrationInterface {
    name = 'UserOwnerships1767743575454'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "device" ADD "userUuid " character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "device" ADD "userUuid" uuid`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "userUuid" uuid NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP CONSTRAINT "FK_ab2582a374b3e0b20daccb2348a"`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "platform" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "priority" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "userUuid" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD CONSTRAINT "FK_ab2582a374b3e0b20daccb2348a" FOREIGN KEY ("userUuid") REFERENCES "user"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "device" ADD CONSTRAINT "FK_8863b1748726fde31f79e455e73" FOREIGN KEY ("userUuid") REFERENCES "user"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_4a113ce905ba63e9ee2c4b2240d" FOREIGN KEY ("userUuid") REFERENCES "user"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_4a113ce905ba63e9ee2c4b2240d"`);
        await queryRunner.query(`ALTER TABLE "device" DROP CONSTRAINT "FK_8863b1748726fde31f79e455e73"`);
        await queryRunner.query(`ALTER TABLE "backlog_game" DROP CONSTRAINT "FK_ab2582a374b3e0b20daccb2348a"`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "userUuid" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "priority" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ALTER COLUMN "platform" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "backlog_game" ADD CONSTRAINT "FK_ab2582a374b3e0b20daccb2348a" FOREIGN KEY ("userUuid") REFERENCES "user"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "userUuid"`);
        await queryRunner.query(`ALTER TABLE "device" DROP COLUMN "userUuid"`);
        await queryRunner.query(`ALTER TABLE "device" DROP COLUMN "userUuid "`);
    }

}
