import { MigrationInterface, QueryRunner } from "typeorm";

export class GameplaysChangedNullable1765415056481 implements MigrationInterface {
    name = 'GameplaysChangedNullable1765415056481'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "timeSpent" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "status" SET DEFAULT 'playing'`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "party" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "emulator" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "device" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasFullCompletion" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasFullCompletion" SET DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasPlatinum" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasPlatinum" SET DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "completionRequirement" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "rating" DROP NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "additionalInfo" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "additionalInfo" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "rating" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "completionRequirement" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasPlatinum" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasPlatinum" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasFullCompletion" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "hasFullCompletion" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "device" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "emulator" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "party" SET NOT NULL`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "status" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "timeSpent" SET NOT NULL`);
    }

}
