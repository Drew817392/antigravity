import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { Cpu, Router, Activity, ArrowRight, X, Calendar, Server, Shield, Zap, CheckCircle2, ChevronRight, Code } from 'lucide-react';

export default function ProjectsView() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'microservices',
      title: 'Microservices Architecture',
      category: 'DISTRIBUTED SYSTEMS',
      categoryTag: 'memory',
      description: 'A scalable, highly-available microservices architecture engineered for high-throughput distributed systems and fault tolerance.',
      tech: ['Go', 'gRPC', 'Kubernetes'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBpje1qlFdIG6bGwe8y3vdqUEvrIP5kqJ74KuH40cvir172OeAAJhB8ybVrzWyjhIMQPypvupN7TzhJOV8xe9fKjCUy8XU2zXtoP-TVF9yz32wa3D_mSSHpIOjj4iFm6dQp3rLiusRfk5vUr7sIYXPjp7nE3Qy_i8OM6y1WV6hiSGN-FSe3Qrc5BWqF3HmFrh3KIJ_W1vbide8VRwq1XacfqzxWwFu1QOYKOFSb-Qyz9DaM_0n0BZgrN07yn9r3_GrXchGPSZRgHIY',
      link: '#',
      icon: 'Cpu',
      year: '2023'
    },
    {
      id: 'api-gateway',
      title: 'High-Performance API Gateway',
      category: 'CLOUD INFRASTRUCTURE',
      categoryTag: 'router',
      description: 'Lightning-fast API gateway handling millions of requests with intelligent rate limiting, caching, and load balancing.',
      tech: ['Rust', 'Redis', 'PostgreSQL'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHUvF2PoxzCFjJ4Gkrr6hfYFkgmhdKqmv-3-5XkEz77YuiRyevmn38m-muCMH1PAXfJYm94pMb3L8LCDdZnyZw08eKIRAEMH-5HjzuOAThAM7zRfkTjI219S8QmLE3TEca3jBtGnp73h6OiI-Au9h3oBIuA0fQTPShuuKIivQ_InheZzeVQdVMygNEu0O6NvykU3FgkP2idT80i5XJOoe4Jhk-gt_sebFrn0lhKO5DwiLbevEzOV1mC-pVSwryLeaGlsCUJfdQF8A',
      link: '#',
      icon: 'Router',
      year: '2024'
    },
    {
      id: 'data-pipeline',
      title: 'Real-time Data Pipeline',
      category: 'DATA ENGINEERING',
      categoryTag: 'stream',
      description: 'Event-driven data processing pipeline designed for massive scale, real-time analytics, and seamless data streaming.',
      tech: ['Kafka', 'Python', 'Elasticsearch'],
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADbZuDvi16KC9vVZAaoJHzWxf-v0hSGm2gQpPTx8p7OgrF4HqnP4WTUdlyPh9Jibg6bh3mOxECuE-a7gar3mrJBLZb8fG345mGtLSTd2TANyMQdeJ0YCZmuMmjTBo4bha8crXUoicMk__NLEuEkmQMlr234f6GT_uyFuP9mlA7yjJSUG7VG9btg2WyEBtaNx92yC2t7v60k1YBuLUwFFdqmBQjlueaIqJbkmGmpcCzfScX06e4xsNmEZxVvZBLUUkiAo3R_OiUUtg',
      link: '#',
      icon: 'Activity',
      year: '2024'
    }
  ];

  // Helper to render appropriate category icon
  const renderCategoryIcon = (category: string) => {
    switch (category) {
      case 'DISTRIBUTED SYSTEMS':
        return <Cpu className="w-5 h-5 text-primary-container" />;
      case 'CLOUD INFRASTRUCTURE':
        return <Router className="w-5 h-5 text-secondary" />;
      default:
        return <Activity className="w-5 h-5 text-tertiary-fixed-dim" />;
    }
  };

  // Static detailed info for modal presentation
  const getProjectDetails = (projectId: string) => {
    switch (projectId) {
      case 'microservices':
        return {
          overview: 'This core distributed system processes up to 80,000 transactions per second. Developed primarily in Go, it leverages gRPC over TCP for low-latency communication and is packaged in highly optimized container pools overseen by Kubernetes.',
          metrics: [
            { label: 'Throughput', value: '80K req/s' },
            { label: 'Avg Latency', value: '12ms' },
            { label: 'Cluster Size', value: '45 Pods' },
          ],
          challenges: 'Handling packet congestion and consensus logs across multiple dynamic replicas during peak seasonal spikes.',
          solution: 'Designed custom buffer rings in Go and implemented decentralized Raft-based sync loops with aggressive backoffs.',
          codeSnippet: `// Go worker pool routine
func startWorker(id int, jobs <-chan Job, results chan<- Result) {
    for j := range jobs {
        ctx, cancel := context.WithTimeout(context.Background(), 100*time.Millisecond)
        defer cancel()
        
        response, err := grpcClient.ProcessTx(ctx, &pb.TxRequest{Id: j.ID, Payload: j.Data})
        if err != nil {
            log.Printf("Worker %d: transaction failed: %v", id, err)
            results <- Result{ID: j.ID, Success: false}
            continue
        }
        results <- Result{ID: j.ID, Success: response.Ok}
    }
}`
        };
      case 'api-gateway':
        return {
          overview: 'A lightning-fast cloud entry gateway engineered in Rust. It serves as the primary ingress point, validating OAuth headers, rate-limiting malicious bots using sliding-window Redis token buckets, and routing traffic across micro-servers.',
          metrics: [
            { label: 'Avg Speed', value: '1.2ms' },
            { label: 'Peak Capacity', value: '1.5M/min' },
            { label: 'Memory Footprint', value: '42MB' },
          ],
          challenges: 'Reducing memory leak overhead and preventing cascade failures when individual backend cluster services time out.',
          solution: 'Built custom non-blocking asynchronous multiplexers in Rust with Tokio, coupled with automated circuit breakers.',
          codeSnippet: `// Rust async rate-limiter check
async fn is_rate_limited(redis: &mut Connection, client_ip: &str) -> Result<bool, GatewayError> {
    let key = format!("rate:{}", client_ip);
    let current: u32 = redis.get(&key).await.unwrap_or(0);
    
    if current >= MAX_REQUESTS_PER_MINUTE {
        Ok(true)
    } else {
        let _: () = redis.incr(&key, 1).await?;
        let _: () = redis.expire(&key, 60).await?;
        Ok(false)
    }
}`
        };
      case 'data-pipeline':
        return {
          overview: 'An event-driven analytical system designed to capture telemetry events. It feeds Kafka stream topics, processes raw JSON packets into parquet batches, and dynamically indexes search indices in Elasticsearch for sub-second search analysis.',
          metrics: [
            { label: 'Data Ingestion', value: '3.2 TB/day' },
            { label: 'Processing Lag', value: '<500ms' },
            { label: 'Node Size', value: '12 Nodes' },
          ],
          challenges: 'Managing stream backpressure and out-of-order schema structural drift on IoT device log payloads.',
          solution: 'Implemented schema registry checks and custom dead-letter queue structures to buffer malformed payloads without halting ingestion pipelines.',
          codeSnippet: `# Python Spark streaming routine
def process_stream_batch(df, batch_id):
    parsed_df = df.select(from_json(col("value").cast("string"), telemetry_schema).alias("data"))
    clean_df = parsed_df.select("data.*").filter(col("data.device_id").isNotNull())
    
    clean_df.write \\
        .format("org.elasticsearch.spark.sql") \\
        .option("es.resource", "telemetry-logs/_doc") \\
        .mode("append") \\
        .save()`
        };
      default:
        return null;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full py-8"
      id="projects-view"
    >
      {/* Background Atmosphere */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-container/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      {/* Header Section */}
      <section className="mb-16">
        <h1 className="font-display text-4xl font-extrabold text-primary-fixed mb-4 tracking-tight uppercase text-glow">
          Backend Engineering Projects
        </h1>
        <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          A selection of highly scalable, high-performance server-side architectures, real-time message routers, and fault-tolerant distributed systems.
        </p>
      </section>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <article 
            key={project.id}
            className="glass-card flex flex-col rounded-xl overflow-hidden group select-none transition-all duration-300"
          >
            {/* Image Box */}
            <div className="h-64 overflow-hidden relative bg-surface-container">
              <img 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                alt={project.title} 
                src={project.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest to-transparent opacity-70"></div>
            </div>

            {/* Info Box */}
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center gap-2 mb-4">
                {renderCategoryIcon(project.category)}
                <span className="font-label-md text-xs text-primary-fixed-dim tracking-wider font-semibold">
                  {project.category}
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-on-surface mb-3 group-hover:text-primary-container transition-colors">
                {project.title}
              </h2>

              <p className="font-body-md text-sm text-on-surface-variant mb-6 line-clamp-3 leading-relaxed">
                {project.description}
              </p>

              {/* Technologies Chips */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((t) => (
                  <span 
                    key={t}
                    className="tech-badge px-3 py-1 rounded-full font-label-md text-[11px] font-semibold"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <div className="mt-auto pt-4 border-t border-outline-variant/15">
                <button 
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-2 font-label-md text-xs text-primary-container font-bold hover:gap-3 transition-all cursor-pointer group/link"
                >
                  <span>Ver Proyecto</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Project Details Modal (Drawer sliding overlay) */}
      <AnimatePresence>
        {selectedProject && (() => {
          const details = getProjectDetails(selectedProject.id);
          return (
            <div className="fixed inset-0 z-50 flex justify-end">
              {/* Overlay background */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              />

              {/* Drawer Content */}
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative w-full max-w-2xl h-full bg-surface-container-high border-l border-outline-variant/30 shadow-2xl p-6 md:p-8 overflow-y-auto z-10 flex flex-col justify-between"
              >
                {/* Upper row header */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center gap-2 bg-surface-container/80 border border-outline-variant/30 px-3 py-1.5 rounded-lg">
                      {renderCategoryIcon(selectedProject.category)}
                      <span className="font-label-md text-xs text-primary-fixed-dim uppercase tracking-wider font-semibold">
                        {selectedProject.category}
                      </span>
                    </div>

                    <button 
                      onClick={() => setSelectedProject(null)}
                      className="p-2 hover:bg-surface-bright/50 border border-outline-variant/30 hover:border-outline-variant/50 rounded-lg text-on-surface-variant hover:text-on-surface transition-all cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Project Titles */}
                  <h2 className="font-display text-3xl font-extrabold text-on-surface mb-2 tracking-tight">
                    {selectedProject.title}
                  </h2>
                  <div className="flex gap-4 items-center text-xs text-on-surface-variant/70 mb-6 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{selectedProject.year || '2024'}</span>
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-outline-variant/60"></span>
                    <span>Madrid / Remote</span>
                  </div>

                  {/* Banner Image */}
                  <div className="w-full h-48 rounded-xl overflow-hidden mb-8 border border-outline-variant/30">
                    <img className="w-full h-full object-cover" src={selectedProject.image} alt={selectedProject.title} />
                  </div>

                  {/* Overview Paragraph */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-label-md text-xs uppercase tracking-widest text-primary-fixed-dim font-bold mb-2">
                        Descripción del Sistema
                      </h4>
                      <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                        {details?.overview}
                      </p>
                    </div>

                    {/* Metrics Dashboard */}
                    {details && (
                      <div className="grid grid-cols-3 gap-3 bg-surface-container-lowest/80 border border-outline-variant/20 p-4 rounded-xl">
                        {details.metrics.map((m) => (
                          <div key={m.label} className="text-center">
                            <span className="block font-display font-extrabold text-lg md:text-xl text-primary-fixed-dim text-glow">
                              {m.value}
                            </span>
                            <span className="block text-[10px] uppercase text-on-surface-variant font-semibold tracking-wider mt-1">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Challenges Block */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-surface-container/60 border border-outline-variant/20 p-4 rounded-xl flex gap-3">
                        <Shield className="w-5 h-5 text-error shrink-0 mt-0.5" />
                        <div>
                          <h5 className="font-label-md text-xs font-bold text-on-surface mb-1">El Desafío</h5>
                          <p className="text-xs text-on-surface-variant leading-relaxed">{details?.challenges}</p>
                        </div>
                      </div>

                      <div className="bg-surface-container/60 border border-outline-variant/20 p-4 rounded-xl flex gap-3">
                        <Zap className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                        <div>
                          <h5 className="font-label-md text-xs font-bold text-on-surface mb-1">La Solución</h5>
                          <p className="text-xs text-on-surface-variant leading-relaxed">{details?.solution}</p>
                        </div>
                      </div>
                    </div>

                    {/* Source Code excerpt */}
                    {details?.codeSnippet && (
                      <div>
                        <div className="flex items-center gap-1.5 mb-2 text-on-surface-variant">
                          <Code className="w-4 h-4 text-primary-container" />
                          <h4 className="font-label-md text-xs uppercase tracking-widest text-primary-fixed-dim font-bold">
                            Código / Prototipo de Arquitectura
                          </h4>
                        </div>
                        <pre className="bg-surface-container-lowest border border-outline-variant/40 rounded-xl p-4 text-2xs md:text-xs text-secondary overflow-x-auto font-code leading-relaxed max-h-56">
                          <code>{details.codeSnippet}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer buttons of drawer */}
                <div className="mt-8 pt-4 border-t border-outline-variant/20 flex gap-3">
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="w-full bg-surface-bright text-on-surface hover:bg-surface-container font-label-md text-xs font-bold py-3.5 rounded-lg border border-outline-variant/40 transition-all cursor-pointer text-center"
                  >
                    Cerrar Detalle
                  </button>
                </div>

              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

    </motion.div>
  );
}
