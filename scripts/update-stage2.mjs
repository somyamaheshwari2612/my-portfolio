import fs from 'fs';

// 1. Read files
const projectsPath = 'data/projects.json';
const projectsData = JSON.parse(fs.readFileSync(projectsPath, 'utf8'));

const achievementsPath = 'data/achievements.json';
const achievementsData = JSON.parse(fs.readFileSync(achievementsPath, 'utf8'));

const ideasPath = 'data/ideas.json';
const ideasData = JSON.parse(fs.readFileSync(ideasPath, 'utf8'));

// 2. Move Anvay out of projects
const anvayIndex = projectsData.projects.findIndex(p => p.id === 'project-anvay');
if (anvayIndex !== -1) {
    projectsData.projects.splice(anvayIndex, 1);
}

// 3. Set featured flags
for (const project of projectsData.projects) {
    if (['deluludose', 'somy-panchang', 'ohmypy'].includes(project.slug)) {
        project.featured = true;
    } else {
        project.featured = false;
    }
}
fs.writeFileSync(projectsPath, JSON.stringify(projectsData, null, 4));

// 4. Update achievements (remove categories, update relatedIds)
achievementsData.categories = achievementsData.categories.filter(cat => 
    !['Community', 'Recognition', 'Personal'].includes(cat.name)
);

for (const cat of achievementsData.categories) {
    for (const ach of cat.achievements) {
        if (ach.relatedIds) {
            ach.relatedIds = ach.relatedIds.map(id => id === 'project-anvay' ? 'exp-anvay' : id);
        }
    }
}
fs.writeFileSync(achievementsPath, JSON.stringify(achievementsData, null, 4));

// 5. Update ideas (update relatedIds)
for (const idea of ideasData.ideas) {
    if (idea.relatedIds) {
        idea.relatedIds = idea.relatedIds.map(id => id === 'project-anvay' ? 'exp-anvay' : id);
    }
}
fs.writeFileSync(ideasPath, JSON.stringify(ideasData, null, 4));

console.log('Successfully updated JSON data.');
