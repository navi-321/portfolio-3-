'use client';

import React from 'react';

interface Project {
  index: string;
  name: string;
  location: string;
  year: string;
  intent: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  layout: 'image-left' | 'image-right';
}

const projects: Project[] = [
{
  index: '01',
  name: 'Haven House',
  location: 'Sonoma County, California',
  year: '2023',
  intent: 'A family residence nestled into rolling vineyard hills, where indoor and outdoor living dissolve into one continuous experience.',
  imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
  imageAlt: 'Modern vineyard home with large glass windows and natural wood exterior',
  imageCaption: 'Exterior · Western facade',
  layout: 'image-left'
},
{
  index: '02',
  name: 'Kinship Office',
  location: 'Portland, Oregon',
  year: '2022',
  intent: 'A creative workspace designed around the rituals of collaboration, featuring a central atrium that shifts with the Pacific Northwest light.',
  imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
  imageAlt: 'Modern office interior with natural light, wood accents, and collaborative spaces',
  imageCaption: 'Interior · Common area',
  layout: 'image-right'
},
{
  index: '03',
  name: 'Driftwood Cabin',
  location: 'Orcas Island, Washington',
  year: '2024',
  intent: 'A compact retreat built from reclaimed cedar and glass, perched quietly where forest meets shoreline.',
  imageUrl: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200&q=80",
  imageAlt: 'Small modern cabin with wood siding surrounded by evergreen forest',
  imageCaption: 'Exterior · Entry approach',
  layout: 'image-left'
},
{
  index: '04',
  name: 'Merchant Commons',
  location: 'Seattle, Washington',
  year: '2021',
  intent: 'A mixed-use development honoring the industrial heritage of the district while introducing warm, habitable spaces for modern commerce.',
  imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80",
  imageAlt: 'Mixed-use commercial building with brick and glass exterior in urban setting',
  imageCaption: 'Street view · Southeast corner',
  layout: 'image-right'
}];


const ProjectRow: React.FC<{project: Project;isLast: boolean;}> = ({ project, isLast }) => {
  const isLeft = project.layout === 'image-left';

  return (
    <div
      id={project.index === '01' ? 'projects' : undefined}
      className="project-item">
      
      <div
        className={`grid grid-cols-1 md:grid-cols-asymmetric ${
        isLeft ? '' : 'md:[grid-template-columns:40fr_60fr]'} min-h-[65vh]`
        }>
        
        {/* Image column — always 60 */}
        <div
          className={`project-image-wrap ${
          isLeft ? 'md:order-1' : 'md:order-2'} h-[50vw] md:h-auto min-h-[340px]`
          }>
          
          <img
            src={project.imageUrl}
            alt={project.imageAlt}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy" />
          
          {/* Caption */}
          <div className="absolute bottom-6 left-6 z-10">
            <span className="caption-line">{project.imageCaption}</span>
          </div>
        </div>

        {/* Text column — 40 */}
        <div
          className={`flex flex-col justify-center px-10 md:px-16 py-16 bg-sand-white ${
          isLeft ? 'md:order-2' : 'md:order-1'}`
          }>
          
          <div className={`reveal-${isLeft ? 'right' : 'left'} delay-1`}>
            {/* Index */}
            <span className="project-index block mb-6">
              {project.index} / 04
            </span>

            {/* Sage line */}
            <div className="project-line mb-7" />

            {/* Name */}
            <h2
              className="font-display font-normal text-charcoal leading-tight mb-3"
              style={{
                fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)',
                letterSpacing: '-0.01em'
              }}>
              
              {project.name}
            </h2>

            {/* Location + Year */}
            <div className="flex items-center gap-3 mb-9">
              <span className="section-label">{project.location}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-light-border" />
              <span className="section-label">{project.year}</span>
            </div>

            {/* Intent */}
            <p
              className="font-sans font-light text-charcoal/75 leading-relaxed"
              style={{ fontSize: '0.9rem', maxWidth: '32ch', letterSpacing: '0.01em', lineHeight: 1.7 }}>
              
              {project.intent}
            </p>
          </div>
        </div>
      </div>

      {!isLast && <div className="section-divider" />}
    </div>);

};

const BuiltWorkSection: React.FC = () => {
  return (
    <section className="w-full">
      {/* Section header */}
      <div className="max-w-[1440px] mx-auto px-8 md:px-12 py-20 flex items-center justify-between reveal-up">
        <div className="flex items-center gap-6">
          <span className="section-label">Selected Projects</span>
          <div className="w-10 h-px bg-light-border" />
          <span className="section-label">2021 – 2024</span>
        </div>
        <span className="section-label hidden md:block">
          Full portfolio available upon request
        </span>
      </div>

      {/* Project rows */}
      {projects.map((project, i) =>
      <ProjectRow
        key={project.index}
        project={project}
        isLast={i === projects.length - 1} />

      )}
    </section>);

};

export default BuiltWorkSection;