import request from 'supertest';
import app from '../src/app';

describe('Player API', () => {
  describe('GET /players/:id', () => {
    it('should return a player when a valid ID is provided', async () => {
      const response = await request(app).get('/players/1');
      
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('id', 1);
      expect(response.body).toHaveProperty('name', 'ShadowStrike');
      expect(response.body).toHaveProperty('wins', 15);
      expect(response.body).toHaveProperty('losses', 5);
      expect(response.body).toHaveProperty('totalScore', 28500);
    });



    it('should return 404 when an invalid ID is provided', async () => {
      const response = await request(app).get('/players/5');
      
      expect(response.status).toBe(404);
      expect(response.body).toEqual({ message: 'Player not found' });
    });
  });
});
