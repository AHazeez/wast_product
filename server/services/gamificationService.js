const User = require('../models/User');
const WasteRecord = require('../models/WasteRecord');

class GamificationService {
  // Badge definitions
  static badges = [
    { 
      id: 'first_sort', 
      name: 'First Sort', 
      description: 'Classify your first waste item', 
      criteria: { wasteRecords: 1 },
      points: 10 
    },
    { 
      id: 'eco_warrior', 
      name: 'Eco Warrior', 
      description: 'Classify 50 waste items', 
      criteria: { wasteRecords: 50 },
      points: 100 
    },
    { 
      id: 'recycling_champion', 
      name: 'Recycling Champion', 
      description: 'Recycle 20 items', 
      criteria: { wasteType: 'recyclable', count: 20 },
      points: 150 
    },
    { 
      id: 'organic_master', 
      name: 'Organic Master', 
      description: 'Dispose 30 organic waste items', 
      criteria: { wasteType: 'organic', count: 30 },
      points: 120 
    },
    { 
      id: 'community_hero', 
      name: 'Community Hero', 
      description: 'Earn 500 points', 
      criteria: { points: 500 },
      points: 200 
    },
    { 
      id: 'hazardous_handler', 
      name: 'Hazardous Handler', 
      description: 'Safely dispose 10 hazardous items', 
      criteria: { wasteType: 'hazardous', count: 10 },
      points: 180 
    },
    { 
      id: 'monthly_champion', 
      name: 'Monthly Champion', 
      description: 'Classify 100 items in a month', 
      criteria: { wasteRecordsMonthly: 100 },
      points: 250 
    }
  ];

  // Check and award badges to a user
  static async checkAndAwardBadges(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const newBadges = [];
      const wasteRecords = await WasteRecord.countDocuments({ userId });
      
      // Check each badge
      for (const badge of this.badges) {
        // Skip if user already has this badge
        if (user.badges.includes(badge.id)) continue;

        let shouldAward = false;

        // Check different criteria types
        if (badge.criteria.wasteRecords) {
          shouldAward = wasteRecords >= badge.criteria.wasteRecords;
        } 
        else if (badge.criteria.wasteType && badge.criteria.count) {
          const typeCount = await WasteRecord.countDocuments({ 
            userId, 
            wasteType: badge.criteria.wasteType 
          });
          shouldAward = typeCount >= badge.criteria.count;
        } 
        else if (badge.criteria.points) {
          shouldAward = user.points >= badge.criteria.points;
        }
        else if (badge.criteria.wasteRecordsMonthly) {
          const oneMonthAgo = new Date();
          oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
          
          const monthlyCount = await WasteRecord.countDocuments({ 
            userId, 
            createdAt: { $gte: oneMonthAgo } 
          });
          shouldAward = monthlyCount >= badge.criteria.wasteRecordsMonthly;
        }

        if (shouldAward) {
          user.badges.push(badge.id);
          newBadges.push(badge);
          
          // Award bonus points for earning the badge
          user.points += badge.points;
        }
      }

      if (newBadges.length > 0) {
        await user.save();
      }

      return newBadges;
    } catch (error) {
      throw new Error(`Failed to check badges: ${error.message}`);
    }
  }

  // Get all available badges
  static getBadges() {
    return this.badges;
  }

  // Get user's badges with details
  static async getUserBadges(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const userBadges = this.badges.map(badge => ({
        ...badge,
        earned: user.badges.includes(badge.id)
      }));

      return userBadges;
    } catch (error) {
      throw new Error(`Failed to get user badges: ${error.message}`);
    }
  }

  // Get leaderboard
  static async getLeaderboard(limit = 10) {
    try {
      const users = await User.find({ role: 'citizen' })
        .sort({ points: -1 })
        .limit(limit)
        .select('name points level badges');
      
      return users.map((user, index) => ({
        rank: index + 1,
        id: user._id,
        name: user.name,
        points: user.points,
        level: user.level,
        badges: user.badges.length
      }));
    } catch (error) {
      throw new Error(`Failed to get leaderboard: ${error.message}`);
    }
  }

  // Get user rank
  static async getUserRank(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }
      
      const rank = await User.countDocuments({
        points: { $gt: user.points },
        role: 'citizen'
      });
      
      return { rank: rank + 1, points: user.points };
    } catch (error) {
      throw new Error(`Failed to get user rank: ${error.message}`);
    }
  }

  // Level up logic
  static calculateLevel(points) {
    // Simple level calculation: level = sqrt(points / 10)
    return Math.max(1, Math.floor(Math.sqrt(points / 10)));
  }

  // Check if user should level up
  static async checkLevelUp(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      const newLevel = this.calculateLevel(user.points);
      
      if (newLevel > user.level) {
        user.level = newLevel;
        await user.save();
        return { leveledUp: true, newLevel };
      }
      
      return { leveledUp: false };
    } catch (error) {
      throw new Error(`Failed to check level up: ${error.message}`);
    }
  }
}

module.exports = GamificationService;