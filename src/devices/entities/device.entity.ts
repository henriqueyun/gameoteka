import { Gameplay } from "../../gameplays/entities/gameplay.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Device {
    @PrimaryGeneratedColumn('uuid')
    uuid: string

    @Column()
    description: string

    @Column()
    handheld: boolean

    @Column()
    nativeSystem: string

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date
}
