import React from 'react';
import { 
  Building2, ShoppingBag, Car, Landmark, Stethoscope, Laptop, 
  Target, TrendingUp, Users, Zap, ShieldAlert, HeartHandshake,
  Lightbulb, Database, Search, Rocket
} from 'lucide-react';
import { QuestionDef } from './types';

export const QUESTIONS: QuestionDef[] = [
  {
    key: 'industry',
    title: 'SECTOR ANALYSIS',
    subtitle: 'あなたの業界を選択してください',
    options: [
      { id: 'retail', label: '小売・流通', icon: <ShoppingBag /> },
      { id: 'finance', label: '金融・保険', icon: <Landmark /> },
      { id: 'manufacturing', label: 'メーカー・製造', icon: <Car /> },
      { id: 'tech', label: 'IT・通信', icon: <Laptop /> },
      { id: 'service', label: 'サービス・インフラ', icon: <Building2 /> },
      { id: 'medical', label: '医療・ヘルスケア', icon: <Stethoscope /> },
    ]
  },
  {
    key: 'department',
    title: 'USER ROLE',
    subtitle: 'あなたの所属部門は？',
    options: [
      { id: 'marketing', label: 'マーケティング・広報', icon: <Target /> },
      { id: 'dx', label: 'DX・デジタル推進', icon: <Zap /> },
      { id: 'sales', label: '営業・事業開発', icon: <TrendingUp /> },
      { id: 'planning', label: '経営企画', icon: <Lightbulb /> },
      { id: 'cs', label: 'CS・サポート', icon: <Users /> },
    ]
  },
  {
    key: 'kpi',
    title: 'MISSION OBJECTIVE',
    subtitle: '最も伸ばしたいKPIは？',
    options: [
      { id: 'ltv', label: 'LTV (顧客生涯価値)', icon: <HeartHandshake /> },
      { id: 'acquisition', label: '新規顧客獲得数', icon: <Users /> },
      { id: 'retention', label: '継続率・解約阻止', icon: <ShieldAlert /> },
      { id: 'brand', label: 'ブランド認知', icon: <Target /> },
      { id: 'arpu', label: '客単価 (ARPU)', icon: <TrendingUp /> },
    ]
  },
  {
    key: 'challenge',
    title: 'SYSTEM BLOCKAGE',
    subtitle: '現在の最大の課題感は？',
    options: [
      { id: 'silo', label: 'データ・組織のサイロ化', icon: <Database /> },
      { id: 'resource', label: 'リソース・人材不足', icon: <Users /> },
      { id: 'legacy', label: 'レガシーシステム', icon: <Laptop /> },
      { id: 'idea', label: '新規アイデアの枯渇', icon: <Lightbulb /> },
      { id: 'customer_view', label: '顧客解像度の低さ', icon: <Search /> },
    ]
  },
  {
    key: 'strength',
    title: 'CORE ASSET',
    subtitle: '御社の最大の強みは？',
    options: [
      { id: 'data', label: '保有する顧客データ', icon: <Database /> },
      { id: 'touchpoint', label: 'リアル接点・店舗網', icon: <Building2 /> },
      { id: 'product', label: '製品力・技術力', icon: <Zap /> },
      { id: 'brand_trust', label: 'ブランドへの信頼', icon: <HeartHandshake /> },
      { id: 'content', label: 'コンテンツ・IP', icon: <Lightbulb /> },
    ]
  },
  {
    key: 'idealPartner',
    title: 'TARGET LINK',
    subtitle: '理想の共創パートナー像は？',
    options: [
      { id: 'tech_giant', label: '先端テック企業', icon: <Zap /> },
      { id: 'entertainment', label: 'エンタメ・IPホルダー', icon: <Lightbulb /> },
      { id: 'infrastructure', label: 'インフラ・公共系', icon: <Building2 /> },
      { id: 'startup', label: '異能なスタートアップ', icon: <Rocket /> },
      { id: 'global', label: 'グローバル企業', icon: <Target /> },
    ]
  },
];