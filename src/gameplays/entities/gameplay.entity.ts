import { BacklogGame } from "../../backlog-games/entities/backlog-game.entity";
import { Device } from "../../devices/entities/device.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Gameplay {
    @PrimaryGeneratedColumn('uuid')
    uuid: string

    @Column()
    @OneToOne(type => BacklogGame)
    @JoinColumn()
    backlogGame: string

    @Column({ nullable: true })
    timeSpent: number

    @Column({ default: 'playing' })
    status: 'playing' | 'paused' | 'completed' | 'playing with someone'

    @Column({ nullable: true })
    party: string

    @Column({ nullable: true })
    emulator: string

    @Column({ nullable: true })
    @OneToOne(type => Device)
    @JoinColumn()
    device: string

    @Column({ nullable: true, default: false })
    hasFullCompletion: boolean

    @Column({ nullable: true, default: false })
    hasPlatinum: boolean

    @Column({ nullable: true })
    completionRequirement: string

    @Column({ nullable: true })
    rating: number // 1-10

    @Column()
    order: number

    @Column({ default: 'admin' })
    user: string

    @Column({ nullable: true })
    additionalInfo: string

    @CreateDateColumn()
    createdAt: string

    @UpdateDateColumn()
    updatedAt: string

    @DeleteDateColumn()
    deletedAt: string
}
