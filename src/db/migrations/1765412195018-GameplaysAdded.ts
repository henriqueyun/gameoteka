import { MigrationInterface, QueryRunner } from "typeorm";

export class GameplaysAdded1765412195018 implements MigrationInterface {
    name = 'GameplaysAdded1765412195018'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "gameplay" ("uuid" uuid NOT NULL, "backlogGame" character varying NOT NULL, "timeSpent" integer NOT NULL, "status" character varying NOT NULL, "party" character varying NOT NULL, "emulator" character varying NOT NULL, "device" character varying NOT NULL, "hasFullCompletion" boolean NOT NULL, "hasPlatinum" boolean NOT NULL, "completionRequirement" character varying NOT NULL, "rating" integer NOT NULL, "order" integer NOT NULL, "additionalInfo" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_795aaf5621bdac68e05a247ae3b" PRIMARY KEY ("uuid"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "gameplay"`);
    }

}
