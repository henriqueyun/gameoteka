import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBacklogGames1764296923768 implements MigrationInterface {
    name = 'CreateBacklogGames1764296923768'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "backlog_game" ("uuid" uuid NOT NULL DEFAULT uuid_generate_v4(), "igdb_id" integer NOT NULL, "platform" character varying NOT NULL, "priority" integer NOT NULL, "order" integer NOT NULL, "hasStarted" boolean NOT NULL DEFAULT false, "user" character varying NOT NULL DEFAULT 'admin', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), "deletedAt" TIMESTAMP, CONSTRAINT "PK_11d33a7877177e4935567f492a0" PRIMARY KEY ("uuid"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "backlog_game"`);
    }

}
