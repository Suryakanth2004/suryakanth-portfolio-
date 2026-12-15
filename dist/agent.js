(() => {
  // Register read-only WebMCP tools for in-browser AI agents when supported.
  const mc = typeof navigator !== 'undefined' ? navigator.modelContext : null;
  if (!mc || typeof mc.registerTool !== 'function') return;

  try {
    mc.registerTool({
      name: 'get_contact_info',
      description: 'Get Suryakanth R public contact details, location, CV URL, and external profiles.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false
      },
      async execute() {
        return {
          name: 'Suryakanth R',
          role: 'Software & Web Developer and Electronics Engineer',
          location: 'Coimbatore, Tamil Nadu, India',
          email: 'suryakanth1011@gmail.com',
          phone: '+91 90808 08376',
          website: 'https://suryakanth.in/',
          freelanceStudio: 'https://studio.suryakanth.in/',
          cv: 'https://suryakanth.in/Suryakanth-R.pdf',
          github: 'https://github.com/Suryakanth2004',
          linkedin: 'https://www.linkedin.com/in/suryakanth-r-71b8541b9/'
        };
      }
    });

    mc.registerTool({
      name: 'get_portfolio_info',
      description: 'Get Suryakanth R summary, featured engineering projects, work experience, and core technical skills.',
      inputSchema: {
        type: 'object',
        properties: {
          section: {
            type: 'string',
            enum: ['all', 'projects', 'roles', 'awards'],
            description: 'Which portfolio dataset to return (defaults to all).'
          }
        },
        additionalProperties: false
      },
      async execute(args = {}) {
        const section = args.section || 'all';
        const data = {
          owner: 'Suryakanth R',
          website: 'https://suryakanth.in/',
          studio: 'https://studio.suryakanth.in/'
        };
        if ((section === 'all' || section === 'projects') && typeof projects !== 'undefined') {
          data.projects = projects.map(({ name, category, date, tools, url, summary, result }) => ({
            name, category, date, tools, url, summary, result
          }));
        }
        if ((section === 'all' || section === 'roles') && typeof roles !== 'undefined') {
          data.roles = roles.map(({ org, title, date, place, mode, summary }) => ({
            org, title, date, place, mode, summary
          }));
        }
        if ((section === 'all' || section === 'awards') && typeof awards !== 'undefined') {
          data.awards = awards.map(([title, place, year, summary]) => ({
            title, place, year, summary
          }));
        }
        return data;
      }
    });
  } catch {
    // Ignore registration errors on partial browser implementations.
  }
})();
