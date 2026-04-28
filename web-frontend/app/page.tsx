import type { Metadata } from 'next';
import { FiTrendingUp, FiUsers, FiMap, FiTarget, FiSearch, FiCheckCircle, FiUserCheck } from 'react-icons/fi';

import MainLayout from './(main)/layout';

import FeatureCard from '@/components/features/FeatureCard';
import HeroSection from '@/components/features/HeroSection';
import StatsCard from '@/components/features/StatsCard';
import TestimonialCard from '@/components/features/TestimonialCard';

export const metadata: Metadata = {
  title: '信息平权平台 - 工科生职业导航系统',
  description: '基于真实经验的工科生职业导航系统。不是泛泛而谈，而是过来人告诉你每一步该做什么。技能图谱、经验分享、成长规划，助力你的职业发展。',
  keywords: ['职业规划', '工科生', '求职', '实习', '技能图谱', '经验分享', '成长路径', '大学生就业'],
  openGraph: {
    title: '信息平权平台 - 工科生职业导航系统',
    description: '基于真实经验的工科生职业导航系统。打破信息壁垒，让职业发展不再迷茫。',
    type: 'website',
    locale: 'zh_CN',
  },
};

const statsData = [
  { value: '1000+', label: '活跃用户', icon: <FiUsers className="w-6 h-6" /> },
  { value: '500+', label: '经验分享', icon: <FiTrendingUp className="w-6 h-6" /> },
  { value: '50+', label: '覆盖高校', icon: <FiMap className="w-6 h-6" /> },
  { value: '100+', label: '合作企业', icon: <FiTarget className="w-6 h-6" /> },
];

const featuresData = [
  {
    title: '技能图谱',
    description: '清晰的技能发展路径，让你知道每一步该学什么。从基础到进阶，系统化构建你的核心竞争力。',
    icon: <FiTrendingUp className="w-7 h-7" />,
    href: '/skills',
  },
  {
    title: '经验分享',
    description: '真实的过来人经验，涵盖面试技巧、职场心得、考研攻略等。每一条都是实战总结。',
    icon: <FiUsers className="w-7 h-7" />,
    href: '/experiences',
  },
  {
    title: '成长规划',
    description: '个性化的职业指导，从大一到大四，帮你规划每个关键节点，让选择不再迷茫。',
    icon: <FiMap className="w-7 h-7" />,
    href: '/career-paths',
  },
];

const stepsData = [
  {
    step: '01',
    title: '完善个人信息',
    description: '填写学校、专业、年级等基本信息，让我们更好地了解你的背景。',
  },
  {
    step: '02',
    title: '探索职业路径',
    description: '浏览技能图谱和经验分享，找到适合你的发展方向。',
  },
  {
    step: '03',
    title: '制定成长计划',
    description: '根据推荐制定个人成长计划，并跟踪执行进度。',
  },
];

const testimonialsData = [
  {
    quote: '这个平台帮我明确了大三的学习方向，不再是漫无目的地刷题，而是有针对性地提升核心技能。最后成功拿到了心仪的实习offer！',
    author: '张同学',
    role: '计算机专业大三',
    company: '字节跳动实习生',
  },
  {
    quote: '作为普通二本的学生，以前总觉得和985/211差距太大。通过平台的经验分享，我发现只要方法对路，一样可以进入大厂。',
    author: '李同学',
    role: '软件工程专业',
    company: '腾讯校招',
  },
  {
    quote: '考研还是就业？这个问题困扰了我很久。平台的成长路径分析帮我理清了思路，最终我选择了适合自己的道路。',
    author: '王同学',
    role: '机械工程专业',
    company: '某985高校研究生',
  },
];

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />

      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {statsData.map((stat) => (
              <StatsCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                icon={stat.icon}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              三大核心功能，助你职场突围
            </h2>
            <p className="text-lg text-text-secondary">
              我们不提供空洞的建议，而是用真实的经验和数据，帮你做出明智的选择
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {featuresData.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                href={feature.href}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-b from-primary-50 to-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              三步开启你的职业规划
            </h2>
            <p className="text-lg text-text-secondary">
              简单几步，就能获得个性化的职业发展建议
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12 max-w-5xl mx-auto">
            {stepsData.map((step, index) => (
              <div key={step.step} className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg shadow-primary-500/10 mb-6 border border-border-secondary">
                  <span className="text-2xl font-bold text-primary-500">{step.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {step.title}
                </h3>
                <p className="text-text-secondary">
                  {step.description}
                </p>
                {index < stepsData.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary-200 to-primary-100" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-primary mb-4">
              他们的故事，可能是你的未来
            </h2>
            <p className="text-lg text-text-secondary">
              来自不同学校、不同专业的学长学姐，分享真实的职业发展经历
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonialsData.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                role={testimonial.role}
                company={testimonial.company}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">
              加入我们，开始你的职业规划之旅
            </h2>
            <p className="text-lg text-white/90 mb-8">
              已有 {statsData[0].value} 名工科生在这里找到了方向，下一个就是你
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/register"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 font-semibold rounded-xl hover:bg-neutral-50 transition-colors shadow-lg"
              >
                <FiUserCheck className="w-5 h-5" />
                免费注册
              </a>
              <a
                href="/experiences"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-700/50 text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-primary-700 transition-colors"
              >
                <FiSearch className="w-5 h-5" />
                浏览经验
              </a>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
