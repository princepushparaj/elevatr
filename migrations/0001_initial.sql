-- Initial schema for multi-tenant personal website platform

CREATE TABLE IF NOT EXISTS tenants (
  id TEXT PRIMARY KEY,
  sitekey TEXT NOT NULL UNIQUE,
  config TEXT NOT NULL, -- JSON configuration
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_tenants_sitekey ON tenants(sitekey);

CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY,
  sitekey TEXT NOT NULL,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  published INTEGER DEFAULT 0, -- boolean
  featured INTEGER DEFAULT 0, -- boolean
  tags TEXT NOT NULL, -- JSON array
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  published_at TEXT
);

CREATE INDEX idx_posts_sitekey ON posts(sitekey);
CREATE INDEX idx_posts_slug ON posts(sitekey, slug);
CREATE INDEX idx_posts_published ON posts(sitekey, published, published_at);

CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  sitekey TEXT NOT NULL,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT NOT NULL,
  content TEXT NOT NULL,
  url TEXT,
  github TEXT,
  image TEXT,
  tags TEXT NOT NULL, -- JSON array
  featured INTEGER DEFAULT 0, -- boolean
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX idx_projects_sitekey ON projects(sitekey);
CREATE INDEX idx_projects_slug ON projects(sitekey, slug);
CREATE INDEX idx_projects_featured ON projects(sitekey, featured);

CREATE TABLE IF NOT EXISTS experience (
  id TEXT PRIMARY KEY,
  sitekey TEXT NOT NULL,
  company TEXT NOT NULL,
  position TEXT NOT NULL,
  description TEXT NOT NULL,
  start_date TEXT NOT NULL,
  end_date TEXT,
  current INTEGER DEFAULT 0, -- boolean
  location TEXT,
  url TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX idx_experience_sitekey ON experience(sitekey);
CREATE INDEX idx_experience_dates ON experience(sitekey, start_date, end_date);

CREATE TABLE IF NOT EXISTS contacts (
  id TEXT PRIMARY KEY,
  sitekey TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending, sent, failed
  created_at TEXT NOT NULL
);

CREATE INDEX idx_contacts_sitekey ON contacts(sitekey);
CREATE INDEX idx_contacts_status ON contacts(sitekey, status);
CREATE INDEX idx_contacts_created ON contacts(sitekey, created_at);

CREATE TABLE IF NOT EXISTS audit_log (
  id TEXT PRIMARY KEY,
  sitekey TEXT NOT NULL,
  action TEXT NOT NULL,
  resource TEXT NOT NULL,
  resource_id TEXT,
  user_id TEXT,
  metadata TEXT, -- JSON
  created_at TEXT NOT NULL
);

CREATE INDEX idx_audit_log_sitekey ON audit_log(sitekey);
CREATE INDEX idx_audit_log_created ON audit_log(sitekey, created_at);
CREATE INDEX idx_audit_log_resource ON audit_log(sitekey, resource, resource_id);