import { MigrationInterface, QueryRunner } from "typeorm";

export class GameplaysFKs1767551560442 implements MigrationInterface {
    name = 'GameplaysFKs1767551560442'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "backlogGameUuid" uuid`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "UQ_968ba0de757a08c6c03501f3518" UNIQUE ("backlogGameUuid")`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD "deviceUuid" uuid`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "UQ_191001e2f3211ff990fa76d3289" UNIQUE ("deviceUuid")`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_968ba0de757a08c6c03501f3518" FOREIGN KEY ("backlogGameUuid") REFERENCES "backlog_game"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "gameplay" ADD CONSTRAINT "FK_191001e2f3211ff990fa76d3289" FOREIGN KEY ("deviceUuid") REFERENCES "device"("uuid") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_191001e2f3211ff990fa76d3289"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "FK_968ba0de757a08c6c03501f3518"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "UQ_191001e2f3211ff990fa76d3289"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "deviceUuid"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP CONSTRAINT "UQ_968ba0de757a08c6c03501f3518"`);
        await queryRunner.query(`ALTER TABLE "gameplay" DROP COLUMN "backlogGameUuid"`);
    }

}
