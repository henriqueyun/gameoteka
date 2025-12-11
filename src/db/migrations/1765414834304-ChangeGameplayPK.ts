import { MigrationInterface, QueryRunner } from "typeorm";

export class ChangeGameplayPK1765414834304 implements MigrationInterface {
    name = 'ChangeGameplayPK1765414834304'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "uuid" SET DEFAULT uuid_generate_v4()`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "gameplay" ALTER COLUMN "uuid" DROP DEFAULT`);
    }

}
