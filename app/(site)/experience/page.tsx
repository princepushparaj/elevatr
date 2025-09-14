// Mock experience data - in production this would come from D1 database
const mockExperience = [
  {
    id: '1',
    company: 'Tech Corp',
    position: 'Senior Full Stack Developer',
    description: 'Led development of scalable web applications using React, Node.js, and AWS. Mentored junior developers and improved team productivity by 30%.',
    start_date: '2022-01-01',
    end_date: null,
    current: true,
    location: 'San Francisco, CA',
    url: 'https://techcorp.com',
  },
  {
    id: '2',
    company: 'Startup Inc',
    position: 'Frontend Developer',
    description: 'Built responsive web applications and improved user experience. Collaborated with design team to implement pixel-perfect interfaces.',
    start_date: '2020-06-01',
    end_date: '2021-12-31',
    current: false,
    location: 'Remote',
    url: 'https://startup.com',
  },
  {
    id: '3',
    company: 'Digital Agency',
    position: 'Junior Developer',
    description: 'Developed client websites using modern web technologies. Gained experience in project management and client communication.',
    start_date: '2019-01-01',
    end_date: '2020-05-31',
    current: false,
    location: 'New York, NY',
    url: 'https://digitalagency.com',
  },
]

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
  })
}

export default function ExperiencePage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold tracking-tight">Experience</h1>
        <p className="mb-12 text-lg text-muted-foreground">
          My professional journey and the roles that have shaped my career.
        </p>
        
        <div className="space-y-8">
          {mockExperience.map((job, index) => (
            <div key={job.id} className="relative">
              {/* Timeline line */}
              {index < mockExperience.length - 1 && (
                <div className="absolute left-4 top-12 h-full w-px bg-border" />
              )}
              
              <div className="flex space-x-4">
                {/* Timeline dot */}
                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center">
                  <div className={`h-3 w-3 rounded-full ${job.current ? 'bg-primary' : 'bg-muted-foreground'}`} />
                </div>
                
                {/* Content */}
                <div className="flex-1 space-y-2 pb-8">
                  <div className="flex flex-col space-y-1 sm:flex-row sm:items-center sm:space-x-2 sm:space-y-0">
                    <h2 className="text-xl font-semibold">{job.position}</h2>
                    <span className="text-muted-foreground">•</span>
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-primary hover:underline"
                    >
                      {job.company}
                    </a>
                  </div>
                  
                  <div className="flex flex-col space-y-1 text-sm text-muted-foreground sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
                    <span>
                      {formatDate(job.start_date)} - {job.current ? 'Present' : formatDate(job.end_date!)}
                    </span>
                    {job.location && (
                      <>
                        <span className="hidden sm:inline">•</span>
                        <span>{job.location}</span>
                      </>
                    )}
                  </div>
                  
                  <p className="text-muted-foreground">{job.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}