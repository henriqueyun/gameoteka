import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedDevices1764441898989 implements MigrationInterface {
    name = 'AddedDevices1764441898989'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "device" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "description" character varying NOT NULL, "handheld" boolean NOT NULL, "nativeSystem" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_0683d0c6ce6c0327208a026da57" PRIMARY KEY ("uuid"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "device"`);
    }

}
