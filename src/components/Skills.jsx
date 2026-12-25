import { useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import {
  Folder,
  FolderOpen,
  ChevronRight,
  ChevronDown,
  FileCode,
  Terminal,
  Database,
  Server,
  Layers,
  Settings,
  Shield,
  Copy,
  Check,
  Search,
  Files,
  GitBranch,
  X,
  Play,
  Sparkles,
  Code2,
  Box,
} from 'lucide-react'
import { useLang } from '../context/LanguageContext'

// Modelo de datos para el árbol de proyecto del stack tecnológico
const techStackFolders = [
  {
    id: 'backend-servers',
    categoryKeyIndex: 0, // 'Backend & Servidores'
    folderName: 'backend-and-servers',
    icon: Server,
    color: 'text-emerald-400',
    files: [
      {
        id: 'node-js',
        fileName: 'server.node.js',
        title: 'Node.js',
        ext: 'js',
        extColor: 'text-amber-300 bg-amber-400/10 border-amber-400/30',
        role: 'Server Runtime & Event-Driven Architecture',
        description:
          'Entorno de ejecución asíncrono para lógica de backend de alto rendimiento, microservicios escalables y pipelines con streaming de datos.',
        highlights: ['Async I/O', 'Event Loop', 'Microservicios', 'Streams & Buffers', 'REST & WebSockets'],
        code: `// server.node.js - Arquitectura del Servidor Central
import http from 'node:http';
import { EventEmitter } from 'node:events';

class CoreServer extends EventEmitter {
  constructor(port = 5000) {
    super();
    this.port = port;
  }

  start() {
    const server = http.createServer(async (req, res) => {
      // E/S asíncrona no bloqueante orientada a eventos
      res.setHeader('X-Powered-By', 'Node.js/v20-LTS');
      res.setHeader('Content-Type', 'application/json');

      if (req.url === '/health' && req.method === 'GET') {
        res.writeHead(200);
        return res.end(JSON.stringify({
          status: 'healthy',
          uptime: process.uptime(),
          runtime: 'Node.js Enterprise Engine',
        }));
      }

      res.writeHead(404);
      res.end(JSON.stringify({ error: 'EndpointNotFound' }));
    });

    server.listen(this.port, () => {
      console.log(\`Node.js Core escuchando en el puerto \${this.port}\`);
    });
  }
}

new CoreServer(process.env.PORT || 5000).start();`,
      },
      {
        id: 'express-js',
        fileName: 'router.express.ts',
        title: 'Express.js',
        ext: 'ts',
        extColor: 'text-sky-400 bg-sky-400/10 border-sky-400/30',
        role: 'API Framework & Middleware Pipelines',
        description:
          'Diseño modular de APIs RESTful, controladores desacoplados, middlewares de seguridad, validación de esquemas y gestión centralizada de errores.',
        highlights: ['Routing modular', 'Middlewares', 'Error Handler central', 'CORS & Helmet', 'Controllers desacoplados'],
        code: `// router.express.ts - Enrutador y Middlewares de API RESTful
import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';

const api = express();

// Pipeline global de middlewares de seguridad
api.use(helmet());
api.use(cors({ origin: process.env.ALLOWED_ORIGIN }));
api.use(express.json({ limit: '10mb' }));

// Rutas de comprobación de estado (healthcheck)
api.get('/api/v1/status', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'online',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Interceptor centralizado de errores
api.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({
    error: 'InternalServerError',
    message: err.message,
  });
});

export default api;`,
      },
      {
        id: 'rest-jwt',
        fileName: 'auth.jwt.ts',
        title: 'REST APIs & JWT',
        ext: 'ts',
        extColor: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/30',
        role: 'Stateless Security & RBAC Authorization',
        description:
          'Autenticación stateless basada en tokens criptográficos JWT, control de acceso basado en roles (RBAC) y sanitización de credenciales.',
        highlights: ['JWT Sign & Verify', 'Control de Roles (RBAC)', 'Rutas Protegidas', 'Refresh Tokens', 'Defensive Security'],
        code: `// auth.jwt.ts - Autenticación con Token y Middleware RBAC
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

interface AuthenticatedRequest extends Request {
  user?: { id: string; role: 'admin' | 'moderator' | 'client' };
}

export const verifyAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: Token no proporcionado' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
      role: 'admin' | 'moderator' | 'client';
    };
    req.user = payload;
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Forbidden: Credenciales expiradas o inválidas' });
  }
};`,
      },
      {
        id: 'bun-runtime',
        fileName: 'runtime.bun.ts',
        title: 'Bun',
        ext: 'ts',
        extColor: 'text-amber-200 bg-amber-400/10 border-amber-400/30',
        role: 'Ultra-Fast JavaScript/TypeScript Runtime',
        description:
          'Ejecución nativa de TypeScript a máxima velocidad, menor consumo de memoria, bundling integrado y servidor HTTP ultrarrápido.',
        highlights: ['TypeScript Nativo', 'Fast HTTP Server', 'Bajo Consumo de RAM', 'Bundler & Test Runner', 'Zero-Config TS'],
        code: `// runtime.bun.ts - Motor de Servidor de Alto Rendimiento
export default {
  port: process.env.PORT || 3000,
  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);

    if (url.pathname === '/api/fast-ping') {
      return Response.json({
        engine: 'Bun JavaScript/TypeScript Runtime',
        speed: 'lightning-fast',
        benchmarks: 'Hasta 4 veces menor latencia en respuestas',
        timestamp: performance.now(),
      });
    }

    return new Response('Servidor Bun Activo en Producción', { status: 200 });
  },
};`,
      },
      {
        id: 'nextjs-server',
        fileName: 'next.server.ts',
        title: 'Next.js (Server)',
        ext: 'ts',
        extColor: 'text-violet-300 bg-violet-400/10 border-violet-400/30',
        role: 'Server Actions & Full-Stack Route Handlers',
        description:
          'Desarrollo de Server Actions seguras, Route Handlers optimizados y renderizado híbrido SSR orientado a performance y SEO.',
        highlights: ['Server Actions', 'Route Handlers', 'SSR / SSG Caching', 'Edge Middleware', 'API Endpoints'],
        code: `// next.server.ts - Manejador de Rutas de Servidor
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    
    // Validación y procesamiento en el lado del servidor
    return NextResponse.json(
      {
        success: true,
        data: payload,
        processedAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: 'Carga de datos malformada' }, { status: 400 });
  }
}`,
      },
    ],
  },
  {
    id: 'databases-cloud',
    categoryKeyIndex: 1, // 'Bases de Datos & Cloud'
    folderName: 'databases-and-cloud',
    icon: Database,
    color: 'text-purple-400',
    files: [
      {
        id: 'postgres-sql',
        fileName: 'schema.postgres.sql',
        title: 'PostgreSQL',
        ext: 'sql',
        extColor: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
        role: 'Relational Database & Query Optimization',
        description:
          'Diseño de esquemas relacionales, claves foráneas e integridad referencial, transacciones ACID y creación de índices optimizados (B-Tree/GIN).',
        highlights: ['Transacciones ACID', 'Índices B-Tree & GIN', 'UUID & Foreign Keys', 'Consultas complejas', 'Modelado relacional'],
        code: `-- schema.postgres.sql - Esquema Relacional e Índices
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(50) DEFAULT 'client',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE artworks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Índices optimizados para búsquedas y filtros frecuentes
CREATE INDEX idx_artworks_user ON artworks(user_id);
CREATE INDEX idx_artworks_created ON artworks(created_at DESC);`,
      },
      {
        id: 'supabase-db',
        fileName: 'client.supabase.ts',
        title: 'Supabase',
        ext: 'ts',
        extColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
        role: 'Backend-as-a-Service & Row Level Security',
        description:
          'Gestión de base de datos PostgreSQL en la nube, autenticación con RLS (Row Level Security), Storage de archivos y suscripciones en tiempo real.',
        highlights: ['Políticas RLS', 'Postgres administrado', 'Storage de imágenes', 'Auth integrado', 'Realtime Subscriptions'],
        code: `// client.supabase.ts - Cliente SDK de Supabase y RLS
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function fetchPublishedArtworks() {
  const { data, error } = await supabase
    .from('artworks')
    .select('id, title, price, category, images(url)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}`,
      },
      {
        id: 'mongo-db',
        fileName: 'models.mongo.js',
        title: 'MongoDB',
        ext: 'js',
        extColor: 'text-green-400 bg-green-400/10 border-green-400/30',
        role: 'NoSQL Document Store & Flexible Schemas',
        description:
          'Almacenamiento orientado a documentos JSON/BSON, pipelines de agregación para reportes y modelado flexible con Mongoose ODM.',
        highlights: ['Mongoose ODM', 'Aggregation Pipelines', 'Esquemas flexibles', 'TTL Indexes', 'Consultas no relacionales'],
        code: `// models.mongo.js - Esquema de Documento y Agregaciones
import mongoose from 'mongoose';

const AuditLogSchema = new mongoose.Schema({
  action: { type: String, required: true, index: true },
  payload: { type: Object, default: {} },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  timestamp: { type: Date, default: Date.now, index: { expires: '60d' } }
});

export const AuditLog = mongoose.model('AuditLog', AuditLogSchema);`,
      },
      {
        id: 'firebase-cloud',
        fileName: 'config.firebase.js',
        title: 'Firebase / Firestore',
        ext: 'js',
        extColor: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
        role: 'Realtime Cloud Datastore & Serverless',
        description:
          'Sincronización de datos en tiempo real, reglas de seguridad de Firestore, autenticación social y alojamiento de activos en Firebase Cloud.',
        highlights: ['Cloud Firestore', 'Realtime sync', 'Security Rules', 'Firebase Auth', 'Cloud Storage'],
        code: `// config.firebase.js - Servicios Cloud y Tiempo Real
import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  projectId: process.env.FIREBASE_PROJECT_ID,
};

const app = initializeApp(firebaseConfig);
export const firestore = getFirestore(app);`,
      },
      {
        id: 'prisma-modeling',
        fileName: 'schema.prisma',
        title: 'SQL & Database Modeling',
        ext: 'prisma',
        extColor: 'text-indigo-400 bg-indigo-400/10 border-indigo-400/30',
        role: 'ORM & Declarative Database Schema',
        description:
          'Modelado declarativo y tipado estricto para bases de datos relacionales, control de migraciones reproducibles y optimización de relaciones.',
        highlights: ['Modelado de datos', 'Migraciones automáticas', 'Typescript Client', 'Relaciones 1:N y N:M', 'Control de versiones DB'],
        code: `// schema.prisma - Modelado Relacional Declarativo
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Project {
  id          String   @id @default(uuid())
  title       String
  description String
  tags        String[]
  createdAt   DateTime @default(now())
  user        User     @relation(fields: [userId], references: [id])
  userId      String
}`,
      },
    ],
  },
  {
    id: 'devops-tools',
    categoryKeyIndex: 2, // 'Herramientas & DevOps'
    folderName: 'devops-and-tools',
    icon: Terminal,
    color: 'text-amber-400',
    files: [
      {
        id: 'git-config',
        fileName: '.gitconfig',
        title: 'Git / GitHub',
        ext: 'git',
        extColor: 'text-orange-400 bg-orange-400/10 border-orange-400/30',
        role: 'Distributed Version Control & CI/CD',
        description:
          'Control de versiones distribuido, ramas estructuradas, Pull Requests, code reviews e integración con GitHub Actions para despliegues continuos.',
        highlights: ['Git Flow', 'Pull Requests & Review', 'Conventional Commits', 'GitHub Actions', 'Rebase & Merge'],
        code: `# .gitconfig - Flujo de Ramas y Colaboración Limpia
git checkout -b feature/auth-jwt-protection
git add src/middleware/auth.ts
git commit -m "feat(security): implement JWT role validation and session refresh"
git push origin feature/auth-jwt-protection

# Rebase y verificación de historial limpio
git rebase -i main`,
      },
      {
        id: 'postman-tests',
        fileName: 'api-suite.postman.json',
        title: 'Postman & API Testing',
        ext: 'json',
        extColor: 'text-orange-300 bg-orange-400/10 border-orange-400/30',
        role: 'Automated API Testing & Documentation',
        description:
          'Validación exhaustiva de endpoints REST, colecciones automatizadas con variables dinámicas de entorno y pruebas de respuestas HTTP.',
        highlights: ['Testing automatizado', 'Colecciones de APIs', 'Variables de entorno', 'Documentación interactiva', 'Mocks'],
        code: `{
  "info": {
    "name": "Backend REST API Test Suite",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "POST /api/auth/login",
      "request": {
        "method": "POST",
        "header": [{ "key": "Content-Type", "value": "application/json" }],
        "body": {
          "mode": "raw",
          "raw": "{\\n  \\"email\\": \\"admin@arteotavalo.com\\",\\n  \\"password\\": \\"******\\"\\n}"
        }
      }
    }
  ]
}`,
      },
      {
        id: 'linux-bash',
        fileName: 'deploy.sh',
        title: 'Linux / Bash',
        ext: 'sh',
        extColor: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/30',
        role: 'Server Automation & Shell Scripting',
        description:
          'Scripts automatizados de despliegue, administración de permisos en servidores Linux (Ubuntu/Debian) y gestión de procesos productivos.',
        highlights: ['Shell Scripting', 'Permisos & SSH', 'Servidores Ubuntu/Debian', 'PM2 Process Manager', 'Automatización'],
        code: `#!/usr/bin/env bash
# deploy.sh - Script de Despliegue en Servidor de Producción
set -e

echo "Iniciando despliegue en producción..."
git pull origin main
bun install --frozen-lockfile
bun run build

# Recarga sin tiempo de inactividad con PM2
pm2 reload backend-api --update-env
echo "Servidor actualizado y servicios funcionando correctamente."`,
      },
      {
        id: 'vercel-netlify',
        fileName: 'vercel.json',
        title: 'Vercel / Netlify / Deploy',
        ext: 'json',
        extColor: 'text-gray-300 bg-gray-400/10 border-gray-400/30',
        role: 'Cloud Deployment & Edge CDN',
        description:
          'Despliegues automatizados desde repositorios, configuración de headers de seguridad, variables de entorno y optimización en CDN global.',
        highlights: ['Continuous Deployment', 'Edge Network', 'Security Headers', 'Environment Config', 'Zero-config deploy'],
        code: `{
  "version": 2,
  "framework": "vite",
  "routes": [
    { "handle": "filesystem" },
    { "src": "/(.*)", "dest": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" }
      ]
    }
  ]
}`,
      },
      {
        id: 'vscode-env',
        fileName: 'settings.json',
        title: 'VS Code',
        ext: 'json',
        extColor: 'text-blue-400 bg-blue-400/10 border-blue-400/30',
        role: 'Developer Productivity & Code Quality',
        description:
          'Configuración avanzada del entorno de desarrollo con linters (ESLint), formateadores (Prettier) y depuración integrada.',
        highlights: ['ESLint & Prettier', 'Debugging integrado', 'TypeScript tooling', 'Snippets a medida', 'Productividad'],
        code: `{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "typescript.updateImportsOnFileMove.enabled": "always"
}`,
      },
    ],
  },
  {
    id: 'frontend-ui',
    categoryKeyIndex: 3, // 'Frontend & UI'
    folderName: 'frontend-and-ui',
    icon: Layers,
    color: 'text-sky-400',
    files: [
      {
        id: 'react-lib',
        fileName: 'App.tsx',
        title: 'React',
        ext: 'tsx',
        extColor: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30',
        role: 'Component Architecture & State Logic',
        description:
          'Interfaces declarativas con Hooks personalizados, renderizado optimizado, gestión de estado y separación estricta de componentes.',
        highlights: ['Custom Hooks', 'Virtual DOM', 'Estado reactivo', 'Context API', 'Componentes modulares'],
        code: `// App.tsx - Hook Personalizado y Estado Reactivo
import React, { useState, useEffect } from 'react';

export function useApiData<T>(endpoint: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(endpoint)
      .then((res) => res.json())
      .then((payload: T) => {
        setData(payload);
        setLoading(false);
      });
  }, [endpoint]);

  return { data, loading };
}`,
      },
      {
        id: 'react-native',
        fileName: 'MobileApp.tsx',
        title: 'React Native & Expo',
        ext: 'tsx',
        extColor: 'text-violet-400 bg-violet-400/10 border-violet-400/30',
        role: 'Cross-Platform Mobile Development',
        description:
          'Aplicaciones móviles para Android e iOS mediante Expo, consumo de APIs backend y experiencias nativas fluidas.',
        highlights: ['Expo Ecosystem', 'Android & iOS', 'Native APIs', 'Haptic feedback', 'Mobile Navigation'],
        code: `// MobileApp.tsx - Componente Móvil Nativo con Expo
import { View, Text, StyleSheet, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';

export function ActionButton({ label, onPress }: { label: string; onPress: () => void }) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <Pressable style={styles.btn} onPress={handlePress}>
      <Text style={styles.txt}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 14, backgroundColor: '#6366f1', borderRadius: 12 },
  txt: { color: '#fff', fontWeight: 'bold', textAlign: 'center' }
});`,
      },
      {
        id: 'typescript-js',
        fileName: 'types.d.ts',
        title: 'TypeScript / JS (ES6+)',
        ext: 'ts',
        extColor: 'text-blue-300 bg-blue-400/10 border-blue-400/30',
        role: 'Static Type Checking & Modern ECMAScript',
        description:
          'Seguridad en tiempo de compilación con tipado estricto, interfaces reutilizables, genéricos avanzados y sintaxis moderna de JavaScript.',
        highlights: ['Strict Typing', 'Generics', 'Interfaces de Dominio', 'ESNext Syntax', 'Zero Runtime Overhead'],
        code: `// types.d.ts - Modelos de Dominio Genéricos y Contratos de API
export interface ApiResponse<T> {
  statusCode: number;
  success: boolean;
  data: T;
  timestamp: string;
}

export interface UserSession {
  id: string;
  email: string;
  role: 'admin' | 'moderator' | 'client';
  permissions: string[];
}`,
      },
      {
        id: 'tailwind-css',
        fileName: 'styles.tailwind.css',
        title: 'Tailwind CSS',
        ext: 'css',
        extColor: 'text-sky-300 bg-sky-400/10 border-sky-400/30',
        role: 'Utility-First Modern Styling',
        description:
          'Diseño responsivo optimizado, tokens de diseño, paletas de colores armónicas, glassmorphism y microinteracciones visuales fluidas.',
        highlights: ['Utility-first', 'Diseño responsivo', 'Dark mode nativo', 'Glassmorphism', 'PurgeCSS optimizado'],
        code: `/* styles.tailwind.css - Sistema de Diseño Moderno */
@layer components {
  .ide-card {
    @apply bg-dark-800/90 backdrop-blur-md border border-dark-600/70 rounded-xl shadow-2xl;
  }
  .active-file-tab {
    @apply bg-dark-850 text-primary-300 border-t-2 border-primary-500 font-mono text-xs;
  }
}`,
      },
      {
        id: 'angular-vue',
        fileName: 'component.vue',
        title: 'Angular & Vue',
        ext: 'vue',
        extColor: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
        role: 'Component Frameworks & Directives',
        description:
          'Comprensión sólida de arquitecturas orientadas a componentes reactivos, enlace de datos bidireccional y directivas de control.',
        highlights: ['Arquitectura de Componentes', 'Two-Way Binding', 'Directivas de plantillas', 'SFC (Single File)', 'Ciclo de vida'],
        code: `<!-- component.vue - Estado Reactivo y Directivas -->
<template>
  <div class="reactive-panel">
    <h3>{{ title }}</h3>
    <button @click="incrementCount">Clics de evento: {{ count }}</button>
  </div>
</template>

<script setup>
import { ref } from 'react';
const count = ref(0);
const incrementCount = () => count.value++;
</script>`,
      },
    ],
  },
]

const allTechnologiesList = [
  'Node.js', 'Express', 'Bun', 'PostgreSQL', 'Supabase', 'MongoDB', 'Firebase',
  'REST APIs', 'JWT Auth', 'SQL', 'TypeScript', 'JavaScript (ES6+)',
  'Python', 'OpenAI API', 'Claude', 'Gemini', 'LangChain', 'LangGraph',
  'RAG', 'Vector Databases', 'Pinecone', 'Hugging Face', 'n8n', 'Prompt Engineering',
  'Git', 'GitHub', 'Postman', 'Linux', 'Vercel', 'Netlify',
  'React', 'React Native', 'Expo', 'Tailwind CSS', 'Angular', 'Vue',
]

// Resaltador de sintaxis personalizado para fragmentos de código con estética VS Code Dark+
function formatSyntaxCode(code) {
  return code.split('\n').map((line, index) => {
    // Líneas de comentario
    if (line.trim().startsWith('//') || line.trim().startsWith('#') || line.trim().startsWith('--') || line.trim().startsWith('/*') || line.trim().startsWith('*') || line.trim().startsWith('<!--')) {
      return (
        <div key={index} className="table-row leading-6">
          <span className="table-cell select-none text-right pr-4 text-gray-600 font-mono text-xs w-8">
            {index + 1}
          </span>
          <span className="table-cell text-emerald-400/70 italic font-mono text-xs whitespace-pre">
            {line}
          </span>
        </div>
      )
    }

    // Resaltado de palabras clave, strings y funciones
    const parts = line.split(/('(?:\\'|[^'])*'|"(?:\\"|[^"])*"|`[\s\S]*?`|\b(?:import|export|from|const|let|var|function|class|return|async|await|new|if|else|try|catch|default|extends|super|interface|type|set|SELECT|FROM|WHERE|CREATE|TABLE|PRIMARY|KEY|INDEX|DEFAULT|REFERENCES|ON|DELETE|CASCADE)\b)/g)

    return (
      <div key={index} className="table-row leading-6">
        <span className="table-cell select-none text-right pr-4 text-gray-600 font-mono text-xs w-8">
          {index + 1}
        </span>
        <span className="table-cell font-mono text-xs whitespace-pre text-gray-200">
          {parts.map((token, pIdx) => {
            if (!token) return null
            // Literales de cadena
            if ((token.startsWith("'") && token.endsWith("'")) || (token.startsWith('"') && token.endsWith('"')) || (token.startsWith('`') && token.endsWith('`'))) {
              return (
                <span key={pIdx} className="text-amber-300">
                  {token}
                </span>
              )
            }
            // Palabras clave reservadas
            if (/^(?:import|export|from|const|let|var|function|class|return|async|await|new|if|else|try|catch|default|extends|super|interface|type|set|SELECT|FROM|WHERE|CREATE|TABLE|PRIMARY|KEY|INDEX|DEFAULT|REFERENCES|ON|DELETE|CASCADE)$/.test(token)) {
              return (
                <span key={pIdx} className="text-purple-400 font-semibold">
                  {token}
                </span>
              )
            }
            // Token normal
            return <span key={pIdx}>{token}</span>
          })}
        </span>
      </div>
    )
  })
}

export default function Skills() {
  const { t } = useLang()
  const { skills } = t
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  // Estado: carpetas expandidas (todas abiertas por defecto como en un árbol de proyecto)
  const [expandedFolders, setExpandedFolders] = useState({
    'backend-servers': true,
    'databases-cloud': true,
    'devops-tools': true,
    'frontend-ui': true,
  })

  // Estado: archivo activo seleccionado
  const [activeFile, setActiveFile] = useState(techStackFolders[0].files[0])
  const [copied, setCopied] = useState(false)
  const [mobileTab, setMobileTab] = useState('explorer') // 'explorer' | 'editor'

  const toggleFolder = (folderId) => {
    setExpandedFolders((prev) => ({
      ...prev,
      [folderId]: !prev[folderId],
    }))
  }

  const expandAll = () => {
    setExpandedFolders({
      'backend-servers': true,
      'databases-cloud': true,
      'devops-tools': true,
      'frontend-ui': true,
    })
  }

  const collapseAll = () => {
    setExpandedFolders({
      'backend-servers': false,
      'databases-cloud': false,
      'devops-tools': false,
      'frontend-ui': false,
    })
  }

  const handleSelectFile = (file) => {
    setActiveFile(file)
    setCopied(false)
    // En pantallas pequeñas, alternar automáticamente al editor para retroalimentación instantánea
    if (window.innerWidth < 1024) {
      setMobileTab('editor')
    }
  }

  const handleCopy = () => {
    if (activeFile?.code) {
      navigator.clipboard.writeText(activeFile.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Buscar carpeta contenedora del archivo activo para las migas de pan (breadcrumbs)
  const activeFolder = useMemo(
    () => techStackFolders.find((f) => f.files.some((file) => file.id === activeFile.id)),
    [activeFile.id]
  )

  const formattedCode = useMemo(
    () => formatSyntaxCode(activeFile.code),
    [activeFile.code]
  )

  const activeCategoryTitle = activeFolder
    ? skills.categories[activeFolder.categoryKeyIndex]
    : 'backend'

  return (
    <section id="skills" className="relative bg-dark-900 overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container-custom section-padding relative z-10" ref={ref}>
        {/* Título de la sección */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary-400 font-mono text-sm mb-3 tracking-widest uppercase">
            {skills.tag}
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">{skills.title}</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-500 to-accent-500 mx-auto rounded-full" />
        </motion.div>

        {/* Contenedor Principal: Mockup Visual Studio Code */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-2xl overflow-hidden border border-dark-600/80 bg-[#121622] shadow-2xl shadow-primary-950/40 mb-16"
        >
          {/* Barra de Título Visual Studio Code */}
          <div className="bg-[#0b0e17] px-4 py-3 border-b border-dark-600/60 flex items-center justify-between select-none">
            {/* Botones de ventana macOS/VS Code */}
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ff5f56] hover:opacity-80 cursor-pointer shadow-sm shadow-red-500/50" />
              <span className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:opacity-80 cursor-pointer shadow-sm shadow-amber-500/50" />
              <span className="w-3 h-3 rounded-full bg-[#27c93f] hover:opacity-80 cursor-pointer shadow-sm shadow-green-500/50" />
              <span className="ml-3 hidden sm:inline-flex items-center gap-1.5 text-xs font-mono text-gray-400">
                <Code2 size={13} className="text-primary-400" />
                <span>Visual Studio Code</span>
              </span>
            </div>

            {/* Título de la ventana en el centro */}
            <div className="flex items-center gap-2 bg-[#181d2c] px-3 py-1 rounded-md border border-dark-600/40 text-xs font-mono text-gray-300 max-w-xs sm:max-w-md truncate">
              <Sparkles size={12} className="text-accent-400 shrink-0" />
              <span className="truncate">
                {skills.workspace_name || 'alejandro-tech-stack'} — {activeFile.fileName}
              </span>
            </div>

            {/* Controles de ventana derechos */}
            <div className="hidden sm:flex items-center gap-2 text-gray-500">
              <span className="text-xs font-mono hover:text-gray-300 cursor-pointer">✕</span>
            </div>
          </div>

          {/* Toggle en pantallas móviles (Explorador / Editor) */}
          <div className="lg:hidden flex border-b border-dark-600/60 bg-[#0d111c]">
            <button
              onClick={() => setMobileTab('explorer')}
              className={`flex-1 py-2.5 text-xs font-mono font-medium flex items-center justify-center gap-2 transition-colors ${mobileTab === 'explorer'
                  ? 'bg-[#151a27] text-white border-b-2 border-primary-500'
                  : 'text-gray-400 hover:text-gray-200'
                }`}
            >
              <Files size={14} className="text-primary-400" />
              <span>{skills.explorer_title || 'EXPLORADOR'}</span>
            </button>
            <button
              onClick={() => setMobileTab('editor')}
              className={`flex-1 py-2.5 text-xs font-mono font-medium flex items-center justify-center gap-2 transition-colors ${mobileTab === 'editor'
                  ? 'bg-[#151a27] text-white border-b-2 border-primary-500'
                  : 'text-gray-400 hover:text-gray-200'
                }`}
            >
              <FileCode size={14} className="text-accent-400" />
              <span>{activeFile.fileName}</span>
            </button>
          </div>

          {/* Cuerpo del IDE: Activity Bar + Explorer + Editor */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
            {/* Columna Izquierda: Activity Bar + Barra Lateral del Explorador */}
            <div
              className={`lg:col-span-5 xl:col-span-4 flex bg-[#0e121d] border-r border-dark-600/60 ${mobileTab === 'editor' ? 'hidden lg:flex' : 'flex'
                }`}
            >
              {/* Activity Bar estrecha de VS Code */}
              <div className="hidden sm:flex flex-col items-center py-4 px-2 w-12 border-r border-dark-600/50 bg-[#090c14] text-gray-500 space-y-5 select-none">
                <button
                  className="text-primary-400 relative p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors"
                  title={skills.explorer_title || 'Explorador'}
                >
                  <div className="absolute -left-2 top-1.5 bottom-1.5 w-0.5 bg-primary-500 rounded-r" />
                  <Files size={18} />
                </button>
                <button
                  className="hover:text-gray-300 p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors"
                  title="Buscar"
                >
                  <Search size={18} />
                </button>
                <button
                  className="hover:text-gray-300 p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors"
                  title="Control de versiones"
                >
                  <GitBranch size={18} />
                </button>
                <button
                  className="hover:text-gray-300 p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors"
                  title="Ejecutar y depurar"
                >
                  <Play size={18} />
                </button>
                <div className="mt-auto space-y-4">
                  <button
                    className="hover:text-gray-300 p-1.5 rounded-lg hover:bg-dark-700/50 transition-colors"
                    title="Configuración"
                  >
                    <Settings size={18} />
                  </button>
                </div>
              </div>

              {/* Panel de Árbol de Proyecto (EXPLORADOR) */}
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Cabecera del Explorador */}
                <div className="px-4 py-3 flex items-center justify-between border-b border-dark-600/40 bg-[#0c0f18]">
                  <span className="text-[11px] font-mono font-bold tracking-wider text-gray-400 uppercase">
                    {skills.explorer_title || 'EXPLORADOR'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={expandAll}
                      title={skills.expand_all || 'Expandir todo'}
                      className="text-[10px] font-mono text-gray-400 hover:text-white px-2 py-0.5 rounded hover:bg-dark-700 transition-colors"
                    >
                      +
                    </button>
                    <button
                      onClick={collapseAll}
                      title={skills.collapse_all || 'Colapsar todo'}
                      className="text-[10px] font-mono text-gray-400 hover:text-white px-2 py-0.5 rounded hover:bg-dark-700 transition-colors"
                    >
                      −
                    </button>
                  </div>
                </div>

                {/* Directorio Raíz del Proyecto */}
                <div className="px-3 py-2 text-xs font-mono font-semibold text-gray-300 flex items-center gap-1.5 bg-[#121624] select-none border-b border-dark-600/30">
                  <ChevronDown size={14} className="text-gray-400" />
                  <Box size={14} className="text-primary-400" />
                  <span className="truncate">{skills.workspace_name || 'alejandro-tech-stack'}</span>
                </div>

                {/* Lista de Carpetas y Archivos */}
                <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
                  {techStackFolders.map((folder) => {
                    const isExpanded = expandedFolders[folder.id]
                    const FolderIcon = isExpanded ? FolderOpen : Folder

                    return (
                      <div key={folder.id} className="select-none">
                        {/* Fila de Carpeta */}
                        <button
                          onClick={() => toggleFolder(folder.id)}
                          className="w-full text-left flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-dark-700/50 text-gray-300 transition-colors group"
                        >
                          <span className="text-gray-500 group-hover:text-gray-300 transition-transform">
                            {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                          </span>
                          <FolderIcon size={16} className={folder.color} />
                          <span className="font-mono text-xs font-medium truncate flex-1">
                            {folder.folderName}
                          </span>
                          <span className="text-[10px] font-mono text-gray-500 bg-dark-700/60 px-1.5 py-0.5 rounded">
                            {folder.files.length}
                          </span>
                        </button>

                        {/* Subárbol de Archivos de la Carpeta */}
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-5 space-y-0.5 mt-0.5 border-l border-dark-600/40 ml-4"
                            >
                              {folder.files.map((file) => {
                                const isSelected = activeFile.id === file.id

                                return (
                                  <button
                                    key={file.id}
                                    onClick={() => handleSelectFile(file)}
                                    className={`w-full text-left flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-mono transition-all group ${isSelected
                                        ? 'bg-primary-950/60 text-white border-l-2 border-primary-400 pl-2 shadow-inner'
                                        : 'text-gray-400 hover:text-gray-200 hover:bg-dark-700/40'
                                      }`}
                                  >
                                    {/* Icono de Extensión de Archivo */}
                                    <span
                                      className={`text-[9px] font-bold px-1 py-0.5 rounded border uppercase shrink-0 ${file.extColor}`}
                                    >
                                      .{file.ext}
                                    </span>

                                    {/* Nombre del Archivo */}
                                    <span className="truncate flex-1 font-mono">
                                      {file.fileName}
                                    </span>

                                    {/* Nombre formal de la tecnología */}
                                    <span
                                      className={`text-[10px] hidden sm:inline-block px-1.5 py-0.2 rounded transition-colors ${isSelected
                                          ? 'text-primary-300 font-semibold'
                                          : 'text-gray-500 group-hover:text-gray-400'
                                        }`}
                                    >
                                      {file.title}
                                    </span>
                                  </button>
                                )
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Columna Derecha: Visor del Editor de Código */}
            <div
              className={`lg:col-span-7 xl:col-span-8 flex flex-col bg-[#141824] ${mobileTab === 'explorer' ? 'hidden lg:flex' : 'flex'
                }`}
            >
              {/* Pestañas Superiores de Archivos Abiertos */}
              <div className="bg-[#0b0e17] flex items-center border-b border-dark-600/50 overflow-x-auto scrollbar-none select-none">
                <div className="flex items-center gap-2 px-4 py-2.5 bg-[#141824] border-t-2 border-primary-500 text-xs font-mono text-white border-r border-dark-600/40">
                  <span className={`text-[9px] font-bold px-1 rounded border uppercase ${activeFile.extColor}`}>
                    .{activeFile.ext}
                  </span>
                  <span className="font-semibold">{activeFile.fileName}</span>
                  <button
                    onClick={() => setMobileTab('explorer')}
                    className="ml-2 text-gray-500 hover:text-gray-300 lg:hidden"
                  >
                    <X size={12} />
                  </button>
                </div>
              </div>

              {/* Barra de Migas de Pan (Breadcrumbs) */}
              <div className="px-4 py-2 bg-[#0e121d] border-b border-dark-600/30 flex items-center justify-between text-xs font-mono text-gray-400">
                <div className="flex items-center gap-1.5 truncate">
                  <span className="text-gray-500">{skills.workspace_name || 'alejandro-tech-stack'}</span>
                  <ChevronRight size={12} className="text-gray-600" />
                  <span className="text-primary-400 font-medium">{activeFolder?.folderName}</span>
                  <ChevronRight size={12} className="text-gray-600" />
                  <span className="text-white font-semibold">{activeFile.fileName}</span>
                </div>

                {/* Botón Copiar Código */}
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-xs font-mono text-gray-400 hover:text-white bg-dark-700/60 hover:bg-dark-600 px-2.5 py-1 rounded transition-colors"
                  title={skills.copy_code || 'Copiar código'}
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-accent-400" />
                      <span className="text-accent-400">{skills.copied || '¡Copiado!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>{skills.copy_code || 'Copiar'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Visor de Código con Coloreado de Sintaxis */}
              <div className="flex-1 p-4 overflow-x-auto bg-[#141824] font-mono text-xs max-h-[380px] overflow-y-auto">
                <div className="table w-full border-collapse">
                  {formattedCode}
                </div>
              </div>

              {/* Ficha Técnica Integrada de la Tecnología (Tech Specs Box) */}
              <div className="p-4 bg-[#0d101a] border-t border-dark-600/60">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded border uppercase ${activeFile.extColor}`}>
                      {activeFile.title}
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      // {activeFile.role}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono text-primary-400/90 bg-primary-950/60 border border-primary-500/20 px-2.5 py-0.5 rounded-full w-fit">
                    {activeCategoryTitle}
                  </span>
                </div>

                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-3">
                  {activeFile.description}
                </p>

                {/* Badges de capacidades clave */}
                <div className="flex flex-wrap gap-1.5">
                  {activeFile.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2 py-0.5 bg-dark-700/50 border border-dark-600 rounded text-[11px] font-mono text-gray-300"
                    >
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>

              {/* Barra de Estado Inferior estilo Visual Studio Code */}
              <div className="bg-primary-700/80 px-3 py-1 text-[11px] font-mono text-white/95 flex items-center justify-between select-none">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 hover:bg-primary-800/60 px-1.5 py-0.5 rounded cursor-pointer">
                    <GitBranch size={12} />
                    <span>main*</span>
                  </span>
                  <span className="flex items-center gap-1 hover:bg-primary-800/60 px-1.5 py-0.5 rounded cursor-pointer">
                    <span>0 errors</span>
                    <span>0 warnings</span>
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline hover:bg-primary-800/60 px-1.5 py-0.5 rounded cursor-pointer">
                    UTF-8
                  </span>
                  <span className="hover:bg-primary-800/60 px-1.5 py-0.5 rounded cursor-pointer uppercase">
                    {activeFile.ext}
                  </span>
                  <span className="hidden sm:inline hover:bg-primary-800/60 px-1.5 py-0.5 rounded cursor-pointer">
                    Prettier ✓
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Nube de Tecnologías Adicionales */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-center text-gray-400 text-sm mb-6 font-mono">{skills.more}</p>
          <div className="flex flex-wrap gap-2.5 justify-center max-w-4xl mx-auto">
            {allTechnologiesList.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.03, duration: 0.3 }}
                className="tech-badge cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
