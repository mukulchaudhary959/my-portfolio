import { Activity, ArrowDownRight, Banknote, BarChart3, Bot, CreditCard, Fingerprint, Layers3, LogIn, QrCode, ReceiptText, ShoppingBag, Wallet } from 'lucide-react';

export const profiles = {
  github: 'https://github.com/mukulchaudhary959',
  linkedin: 'https://www.linkedin.com/in/mukul-chaudhary-aa9808259/',
  leetcode: 'https://leetcode.com/u/mukul959/',
  email: 'mukulchaudhary0303@gmail.com',
};

export const projects = [
  { id: 'aeps', name: 'AEPS', full: 'Aadhaar Enabled Payment System', category: 'Fintech', icon: Fingerprint, color: 'mint', metric: '2,500+', unit: 'transactions / min', stack: ['Node.js', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ'], description: 'High-throughput payment middleware connecting multiple banking providers for agent-led financial transactions.', details: 'Developed and maintained transaction processing and provider routing across 4+ banking providers, with asynchronous messaging and failover.' },
  { id: 'dmt', name: 'DMT', full: 'Domestic Money Transfer', category: 'Fintech', icon: Banknote, color: 'blue', metric: '100+', unit: 'transactions / min', stack: ['Java', 'Spring Boot', 'MongoDB', 'Kafka'], description: 'End-to-end domestic money transfer workflows for sender registration, beneficiaries and transfers.', details: 'Designed transfer workflows with asynchronous processing across 3+ providers.' },
  { id: 'bbps', name: 'BBPS', full: 'Bharat Bill Payment System', category: 'Fintech', icon: ReceiptText, color: 'peach', metric: 'Bill payments', unit: 'provider workflows', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Scheduler', 'Kafka'], description: 'Bill payment services for managing biller interactions and transaction flows across providers.', details: 'Built and enhanced BBPS solutions as part of the fintech engineering team.' },
  { id: 'payout', name: 'Payout Services', full: 'Multi-provider payout services', category: 'Fintech', icon: Wallet, color: 'lavender', metric: 'Payouts', unit: 'service workflows', stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Callbacks'], description: 'Payout service workflows for moving funds through payment providers.', details: 'Worked on payout services in the fintech platform, including callback handling for payout updates.' },
  { id: 'login', name: 'Login', full: 'Agent login services', category: 'Platform', icon: LogIn, color: 'blue', metric: '600k+', unit: 'daily agent logins supported', stack: ['Node.js', 'Redis', 'MongoDB', 'PostgreSQL'], description: 'Login services supporting the daily agent experience across the fintech platform.', details: 'Contributed to authentication services supporting 600,000+ daily agent logins.' },
  { id: 'reports', name: 'Reports', full: 'Reporting & operations', category: 'Platform', icon: BarChart3, color: 'mint', metric: 'Reporting', unit: 'operations visibility', stack: ['Java', 'Node.js', 'PostgreSQL', 'MongoDB'], description: 'Reporting modules for agents, employees and management to track transactions and performance.', details: 'Designed reporting modules and internal management portals for operational monitoring, task assignment and agent performance.' },
  { id: 'qr', name: 'Dynamic QR', full: 'Multi-provider dynamic QR', category: 'Fintech', icon: QrCode, color: 'peach', metric: 'Multi-provider', unit: 'QR workflows', stack: ['Middleware', 'Node.js', 'Redis', 'MongoDB'], description: 'Dynamic QR payment workflows for multiple providers.', details: 'Worked on dynamic QR services spanning multiple payment providers.' },
  { id: 'commerce', name: 'E-Commerce Backend', full: 'Distributed E-Commerce Backend', category: 'Engineering', icon: ShoppingBag, color: 'lavender', metric: 'Microservices', unit: 'event-driven architecture', stack: ['Java', 'Spring Boot', 'Node.js', 'Redis', 'PostgreSQL', 'AWS'], description: 'An event-driven commerce backend with inventory reservations and payment workflows.', details: 'Implemented an API gateway, role-based access, idempotent payments, caching, retries and dead-letter queue workflows.' },
  { id: 'agent', name: 'Code Generator Agent', full: 'AI Code Generator Agent', category: 'Engineering', icon: Bot, color: 'mint', metric: 'Local AI', unit: 'generation workflows', stack: ['Spring AI', 'LangChain4j', 'LangGraph4j', 'Ollama', 'Docker'], description: 'A locally run AI agent for contextual code and text generation.', details: 'Combined retrieval-augmented generation with graph-based orchestration and Markdown output using Ollama for local inference.' },
];

export const achievements = [
  { icon: Activity, value: '2,500+', title: 'Transactions per minute', text: 'Code handles 2,500+ AEPS transactions per minute.' },
  { icon: Layers3, value: '600k+', title: 'Daily agent logins', text: 'Login code handles 600,000+ daily agent logins.' },
  { icon: CreditCard, value: '4+', title: 'Banking providers', text: 'Code handles AEPS routing across 4+ banking providers.' },
  { icon: ArrowDownRight, value: '350+', title: 'LeetCode problems', text: 'Solved through consistent practice.' },
];
