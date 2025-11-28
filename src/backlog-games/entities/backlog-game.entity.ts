import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryColumn, DeleteDateColumn, PrimaryGeneratedColumn, Generated } from "typeorm";

@Entity()
export class BacklogGame {
    @PrimaryGeneratedColumn('uuid')
    uuid: string

    @Column()
    igdb_id: number

    @Column({ nullable: true })
    @Column()
    platform: string

    @Column({ nullable: true })
    @Column()
    priority: number

    @Column({ nullable: true })
    order: number

    @Column({ default: false })
    hasStarted: boolean

    @Column({ default: 'admin' })
    user: string

    @CreateDateColumn()
    createdAt: string

    @UpdateDateColumn()
    updatedAt: string

    @DeleteDateColumn()
    deletedAt: string
}