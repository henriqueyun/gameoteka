import { MigrationInterface, QueryRunner } from "typeorm";

export class GameplaysFKDeviceReset1767561034203 implements MigrationInterface {
    name = 'GameplaysFKDeviceReset1767561034203'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_191001e2f3211ff990fa76d3289"`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME COLUMN "deviceUuid" TO "device"`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME CONSTRAINT "UQ_191001e2f3211ff990fa76d3289" TO "UQ_0742695a93a80b110291afbabef"`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME COLUMN "device" TO "deviceUuid"`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME CONSTRAINT "UQ_0742695a93a80b110291afbabef" TO "UQ_191001e2f3211ff990fa76d3289"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "UQ_191001e2f3211ff990fa76d3289"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "deviceUuid"`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "device" character varying`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "deviceUuid" uuid`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_191001e2f3211ff990fa76d3289" FOREIGN KEY ("deviceUuid") REFERENCES "device"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_191001e2f3211ff990fa76d3289"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "deviceUuid"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "device"`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "deviceUuid" uuid`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "UQ_191001e2f3211ff990fa76d3289" UNIQUE ("deviceUuid")`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME CONSTRAINT "UQ_191001e2f3211ff990fa76d3289" TO "UQ_0742695a93a80b110291afbabef"`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME COLUMN "deviceUuid" TO "device"`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME CONSTRAINT "UQ_0742695a93a80b110291afbabef" TO "UQ_191001e2f3211ff990fa76d3289"`);
        await queryRunner.query(`ALTER TABLE "gameplay" RENAME COLUMN "device" TO "deviceUuid"`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_191001e2f3211ff990fa76d3289" FOREIGN KEY ("deviceUuid") REFERENCES "device"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

}
