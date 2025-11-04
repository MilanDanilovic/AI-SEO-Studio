import fs from 'fs';
import path from 'path';
import { connectDatabase } from '../config/database';
import { Project, Keyword } from '../models';
import axios from 'axios';

async function seed() {
  try {
    await connectDatabase();
    console.log('🌱 Starting seed process...');

    // Create demo project
    console.log('Creating demo project...');
    const project = await Project.findOneAndUpdate(
      { name: 'Demo Project' },
      {
        name: 'Demo Project',
        domain: 'https://example.com',
      },
      { upsert: true, new: true }
    );
    console.log(`✅ Project created: ${project._id}`);

    // Read and import keywords
    const keywordsPath = path.join(process.cwd(), '../../seed/keywords.csv');
    if (fs.existsSync(keywordsPath)) {
      console.log('Importing keywords...');
      const csvContent = fs.readFileSync(keywordsPath, 'utf-8');
      const lines = csvContent.split('\n').filter(line => line.trim());
      const keywords = lines.slice(1).map(line => {
        const [term, volume, kd] = line.split(',').map(s => s.trim());
        return {
          projectId: project._id,
          term,
          volume: parseInt(volume) || undefined,
          kd: parseFloat(kd) || undefined,
        };
      }).filter(kw => kw.term);

      // Clear existing keywords
      await Keyword.deleteMany({ projectId: project._id });
      
      // Insert new keywords
      await Keyword.insertMany(keywords);
      console.log(`✅ Imported ${keywords.length} keywords`);

      // Trigger clustering (optional, only if AI service is running)
      try {
        console.log('Attempting to cluster keywords...');
        const response = await axios.post(
          `http://localhost:4000/api/keywords/${project._id}/cluster`,
          {},
          { timeout: 30000 }
        );
        console.log(`✅ Clustering complete: ${response.data.clusters} clusters created`);
      } catch (error) {
        console.log('⚠️  Clustering skipped (API or AI service not running)');
      }
    } else {
      console.log('⚠️  Keywords CSV not found');
    }

    console.log('✅ Seed complete!');
    console.log(`\nProject ID: ${project._id}`);
    console.log(`Visit: http://localhost:3000/keywords/${project._id}`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
}

seed();

