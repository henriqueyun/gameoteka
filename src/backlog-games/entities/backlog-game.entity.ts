import { User } from "../../users/entities/user.entity";
import { Entity, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";

@Entity()
export class BacklogGame {
    @PrimaryGeneratedColumn('uuid')
    uuid: string

    @Column()
    igdb_id: number

    @Column({ nullable: true })
    platform: string

    @Column({ nullable: true })
    priority: number

    @Column({ nullable: true })
    order: number

    @Column({ default: false })
    hasStarted: boolean

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userUuid' })
    user: User

    @Column({ name: 'userUuid' })
    userUuid: string // use for find, count and at 'where' in general

    @CreateDateColumn()
    createdAt: string

    @UpdateDateColumn()
    updatedAt: string

    @DeleteDateColumn()
    deletedAt: string
}