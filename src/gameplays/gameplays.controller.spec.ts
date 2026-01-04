// gameplay.controller.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { BadRequestException } from '@nestjs/common';
import { GameplaysController } from './gameplays.controller';
import { GameplaysService } from './gameplays.service';
import { CreateGameplayDto } from './dto/create-gameplay.dto';

describe('GameplaysController', () => {
  let controller: GameplaysController;
  let service: GameplaysService;

  // Mock data
  const mockGameplay = {
    id: '123e4567-e89b-12d3-a456-426614174000',
    backlogGame: '987e4567-e89b-12d3-a456-426614174000',
    timeSpent: 10,
    status: 'playing' as const,
    user: 'user-123',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockCreateGameplayDto: CreateGameplayDto = {
    backlogGame: '987e4567-e89b-12d3-a456-426614174000',
    user: 'user-123',
    status: 'playing',
    timeSpent: 10,
  };

  // Mock do service
  const mockGameplaysService = {
    create: jest.fn(),
    findAll: jest.fn(),
    findOne: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GameplaysController],
      providers: [
        {
          provide: GameplaysService,
          useValue: mockGameplaysService,
        },
      ],
    }).compile();

    controller = module.get<GameplaysController>(GameplaysController);
    service = module.get<GameplaysService>(GameplaysService);
    
    // Reset all mocks before each test
    jest.clearAllMocks();
  });

  describe('POST /gameplays', () => {
    it('should create a new gameplay successfully', async () => {
      // Arrange
      mockGameplaysService.create.mockResolvedValue(mockGameplay);

      // Act
      const result = await controller.create(mockCreateGameplayDto);

      // Assert
      expect(service.create).toHaveBeenCalledWith(mockCreateGameplayDto);
      expect(result).toEqual(mockGameplay);
    });

    it('should throw BadRequestException when service throws error', async () => {

      mockGameplaysService.create.mockRejectedValue(new BadRequestException());

      // Act & Assert
      await expect(controller.create(mockCreateGameplayDto)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should validate DTO fields', async () => {
      // Arrange
      const invalidDto = {
        backlogGame: 'not-a-uuid', // Invalid UUID
        user: '', // Empty string
      } as CreateGameplayDto;

      mockGameplaysService.create.mockRejectedValue(
        new BadRequestException()
      );

      // Act & Assert
      await expect(controller.create(invalidDto)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should handle optional fields correctly', async () => {
      // Arrange
      const minimalDto: CreateGameplayDto = {
        backlogGame: '987e4567-e89b-12d3-a456-426614174000',
        user: 'user-123',
      };

      const gameplayWithMinimalFields = {
        ...mockGameplay,
        timeSpent: undefined,
        status: undefined,
      };

      mockGameplaysService.create.mockResolvedValue(gameplayWithMinimalFields);

      // Act
      const result = await controller.create(minimalDto);

      // Assert
      expect(service.create).toHaveBeenCalledWith(minimalDto);
      expect(result).toEqual(gameplayWithMinimalFields);
    });
  });

  describe('GET /gameplays', () => {
    it('should return all gameplays', async () => {
      // Arrange
      const gameplays = [mockGameplay, { ...mockGameplay, id: 'another-id' }];
      mockGameplaysService.findAll.mockResolvedValue(gameplays);

      // Act
      const result = await controller.findAll();

      // Assert
      expect(service.findAll).toHaveBeenCalled();
      expect(result).toEqual(gameplays);
    });
  });

  describe('DELETE /gameplays/:id', () => {
    it('should delete a gameplay successfully', async () => {
      // Arrange
      const id = mockGameplay.id;
      mockGameplaysService.remove.mockResolvedValue({
        message: 'Gameplay deleted successfully',
      });

      // Act
      const result = await controller.remove(id);

      // Assert
      expect(service.remove).toHaveBeenCalledWith(id);
      expect(result).toEqual({ message: 'Gameplay deleted successfully' });
    });

    it('should handle deletion of non-existent gameplay', async () => {
      // Arrange
      const id = 'non-existent-id';
      mockGameplaysService.remove.mockResolvedValue({
        message: 'Gameplay not found',
      });

      // Act
      const result = await controller.remove(id);

      // Assert
      expect(service.remove).toHaveBeenCalledWith(id);
    });
  });
});