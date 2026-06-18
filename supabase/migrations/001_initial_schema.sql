-- ============================================================
-- Directiva Técnica Viva — Esquema inicial de base de datos
-- Ejecutar en: Supabase Dashboard > SQL Editor
-- ============================================================

-- Extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- TABLA: directives
-- ============================================================
CREATE TABLE IF NOT EXISTS directives (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title         TEXT NOT NULL,
  code          TEXT NOT NULL,
  version       TEXT NOT NULL,
  effective_date DATE NOT NULL,
  authority     TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'borrador'
                  CHECK (status IN ('borrador', 'vigente', 'reemplazada', 'archivada')),
  file_url      TEXT,
  extracted_text TEXT,
  observations  TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- TABLA: directive_sections
-- ============================================================
CREATE TABLE IF NOT EXISTS directive_sections (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  directive_id   UUID NOT NULL REFERENCES directives(id) ON DELETE CASCADE,
  section_title  TEXT NOT NULL,
  section_number TEXT,
  content        TEXT NOT NULL,
  order_index    INTEGER NOT NULL DEFAULT 0
);

-- ============================================================
-- TABLA: user_profiles (extiende auth.users de Supabase)
-- ============================================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id        UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  role      TEXT NOT NULL DEFAULT 'reader'
              CHECK (role IN ('reader', 'proposer', 'admin')),
  email     TEXT
);

-- ============================================================
-- TABLA: improvement_proposals
-- ============================================================
CREATE TABLE IF NOT EXISTS improvement_proposals (
  id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at              TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  proposer_name           TEXT NOT NULL,
  unit                    TEXT NOT NULL,
  email                   TEXT NOT NULL,
  affected_section        TEXT NOT NULL,
  proposal_type           TEXT NOT NULL
                            CHECK (proposal_type IN (
                              'aclaracion', 'modificacion', 'incorporacion',
                              'derogacion', 'actualizacion_valores',
                              'correccion_tecnica', 'otro'
                            )),
  detected_problem        TEXT NOT NULL,
  concrete_proposal       TEXT NOT NULL,
  technical_basis         TEXT NOT NULL,
  expected_impact         TEXT NOT NULL,
  urgency                 TEXT NOT NULL DEFAULT 'media'
                            CHECK (urgency IN ('baja', 'media', 'alta')),
  status                  TEXT NOT NULL DEFAULT 'recibida'
                            CHECK (status IN (
                              'recibida', 'en_analisis', 'observada',
                              'aprobada', 'rechazada', 'incorporada'
                            )),
  admin_notes             TEXT,
  incorporated_in_version TEXT,
  attachment_url          TEXT
);

-- ============================================================
-- TABLA: chat_logs
-- ============================================================
CREATE TABLE IF NOT EXISTS chat_logs (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  user_id           UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  question          TEXT NOT NULL,
  answer            TEXT NOT NULL,
  directive_version TEXT NOT NULL,
  sources_used      TEXT
);

-- ============================================================
-- TRIGGER: updated_at automático en directives
-- ============================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS directives_updated_at ON directives;
CREATE TRIGGER directives_updated_at
  BEFORE UPDATE ON directives
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================================
-- TRIGGER: crear perfil automáticamente al registrarse
-- ============================================================
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO user_profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'reader'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE directives          ENABLE ROW LEVEL SECURITY;
ALTER TABLE directive_sections  ENABLE ROW LEVEL SECURITY;
ALTER TABLE improvement_proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_logs           ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles       ENABLE ROW LEVEL SECURITY;

-- --- directives ---
CREATE POLICY "Cualquiera puede leer directivas"
  ON directives FOR SELECT USING (true);

CREATE POLICY "Solo admins pueden insertar directivas"
  ON directives FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Solo admins pueden actualizar directivas"
  ON directives FOR UPDATE USING (
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- --- directive_sections ---
CREATE POLICY "Cualquiera puede leer secciones"
  ON directive_sections FOR SELECT USING (true);

CREATE POLICY "Solo admins gestionan secciones"
  ON directive_sections FOR ALL USING (
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- --- improvement_proposals ---
CREATE POLICY "Cualquiera puede crear propuestas"
  ON improvement_proposals FOR INSERT WITH CHECK (true);

CREATE POLICY "Admins leen todas las propuestas"
  ON improvement_proposals FOR SELECT USING (
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins actualizan propuestas"
  ON improvement_proposals FOR UPDATE USING (
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- --- chat_logs ---
CREATE POLICY "Cualquiera puede insertar logs de chat"
  ON chat_logs FOR INSERT WITH CHECK (true);

CREATE POLICY "Usuarios ven sus propios logs"
  ON chat_logs FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins leen todos los logs"
  ON chat_logs FOR SELECT USING (
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- --- user_profiles ---
CREATE POLICY "Usuarios ven su propio perfil"
  ON user_profiles FOR SELECT USING (id = auth.uid());

CREATE POLICY "Admins ven todos los perfiles"
  ON user_profiles FOR SELECT USING (
    EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Usuarios actualizan su propio perfil"
  ON user_profiles FOR UPDATE USING (id = auth.uid());

-- ============================================================
-- STORAGE: bucket para archivos
-- ============================================================
INSERT INTO storage.buckets (id, name, public)
  VALUES ('directives', 'directives', true)
  ON CONFLICT (id) DO NOTHING;

-- Políticas de storage
DROP POLICY IF EXISTS "Lectura pública de archivos" ON storage.objects;
CREATE POLICY "Lectura pública de archivos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'directives');

DROP POLICY IF EXISTS "Admins suben archivos de directiva" ON storage.objects;
CREATE POLICY "Admins suben archivos de directiva"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'directives'
    AND (
      -- Admins suben directivas
      (
        starts_with(name, 'directives/')
        AND EXISTS (SELECT 1 FROM user_profiles WHERE id = auth.uid() AND role = 'admin')
      )
      OR
      -- Cualquiera puede subir adjuntos de propuestas
      starts_with(name, 'proposals/')
    )
  );

-- ============================================================
-- ÍNDICES para rendimiento
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_directives_status ON directives(status);
CREATE INDEX IF NOT EXISTS idx_proposals_status ON improvement_proposals(status);
CREATE INDEX IF NOT EXISTS idx_proposals_created_at ON improvement_proposals(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chat_logs_user_id ON chat_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_sections_directive_id ON directive_sections(directive_id, order_index);

-- ============================================================
-- COMENTARIO FINAL
-- ============================================================
-- Para asignar rol admin al primer usuario, ejecutar:
-- UPDATE user_profiles SET role = 'admin' WHERE email = 'tu@email.com';
-- ============================================================
