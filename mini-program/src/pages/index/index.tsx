import { View } from "@tarojs/components";
import Taro from "@tarojs/taro";
import { useState } from "react";
import NavigationCard from "../../components/common/NavigationCard";
import ExperienceCardMini from "../../components/common/ExperienceCardMini";
import { ROUTES } from "../../../../shared/constants";
import type { Experience } from "../../../../shared/types";
import "./index.scss";

const featuredExperiences: Experience[] = [
  {
    id: "1",
    authorId: "user1",
    author: { name: "张同学", school: "清华大学" },
    type: "internship",
    company: "字节跳动",
    position: "后端开发实习生",
    content:
      "在字节跳动的实习经历让我深刻理解了大规模分布式系统的设计理念。参与的核心项目让我学到了很多实战经验，尤其是在高并发场景下的系统优化。",
    tags: ["后端", "Python", "分布式系统"],
    verificationStatus: "approved",
    likesCount: 128,
    commentsCount: 23,
    createdAt: new Date("2024-01-15"),
    updatedAt: new Date("2024-01-15"),
  },
  {
    id: "2",
    authorId: "user2",
    author: { name: "李同学", school: "浙江大学" },
    type: "interview",
    company: "阿里巴巴",
    position: "前端开发工程师",
    content:
      "分享一下阿里的前端面试经验。整个过程分为三轮技术面试，重点考察了 JavaScript 基础、框架原理和算法能力。建议提前准备 Vue/React 源码分析。",
    tags: ["前端", "面试", "Vue"],
    verificationStatus: "approved",
    likesCount: 256,
    commentsCount: 45,
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
  },
  {
    id: "3",
    authorId: "user3",
    author: { name: "王同学", school: "上海交通大学" },
    type: "job",
    company: "腾讯",
    position: "产品经理",
    content:
      "从产品实习生转正为产品经理的完整路径。分享如何从技术背景转型产品，以及在腾讯学到的产品思维方法论。",
    tags: ["产品", "职业转型", "腾讯"],
    verificationStatus: "approved",
    likesCount: 189,
    commentsCount: 38,
    createdAt: new Date("2024-01-08"),
    updatedAt: new Date("2024-01-08"),
  },
];

export default function Index() {
  const [stats] = useState({
    experiences: 1234,
    users: 5678,
    skills: 89,
  });

  const handleNavigation = (path: string) => {
    Taro.navigateTo({
      url: path,
    });
  };

  return (
    <View className="index-page">
      <View className="header">
        <View className="header-logo">
          <View className="logo-icon">📊</View>
          <View className="logo-text">信息平权平台</View>
        </View>
        <View className="header-subtitle">
          基于真实经验的工科生职业导航系统
        </View>
      </View>

      <View className="hero">
        <View className="hero-welcome">
          <View className="welcome-title">欢迎来到信息平权平台</View>
          <View className="welcome-desc">
            打破信息壁垒，让每一个有梦想的工科生都能获得真实的职业指导
          </View>
        </View>
        <View className="hero-stats">
          <View className="stat-item">
            <View className="stat-number">{stats.experiences}+</View>
            <View className="stat-label">真实经验</View>
          </View>
          <View className="stat-divider" />
          <View className="stat-item">
            <View className="stat-number">{stats.users}+</View>
            <View className="stat-label">用户</View>
          </View>
          <View className="stat-divider" />
          <View className="stat-item">
            <View className="stat-number">{stats.skills}</View>
            <View className="stat-label">技能节点</View>
          </View>
        </View>
      </View>

      <View className="section">
        <View className="section-title">核心功能</View>
        <View className="navigation-grid">
          <NavigationCard
            icon="🗺️"
            title="技能图谱"
            subtitle="岗位技能需求"
            onClick={() => handleNavigation(ROUTES.SKILLS)}
          />
          <NavigationCard
            icon="💡"
            title="经验分享"
            subtitle="真实案例分享"
            onClick={() => handleNavigation(ROUTES.EXPERIENCES)}
          />
          <NavigationCard
            icon="🎯"
            title="成长路径"
            subtitle="职业规划指南"
            onClick={() => handleNavigation("/career")}
          />
          <NavigationCard
            icon="👤"
            title="个人中心"
            subtitle="管理个人信息"
            onClick={() => handleNavigation(ROUTES.PROFILE)}
          />
        </View>
      </View>

      <View className="section">
        <View className="section-header">
          <View className="section-title">热门经验</View>
          <View
            className="section-more"
            onClick={() => handleNavigation(ROUTES.EXPERIENCES)}
          >
            查看更多
          </View>
        </View>
        <View className="experience-list">
          {featuredExperiences.map((experience) => (
            <ExperienceCardMini
              key={experience.id}
              experience={experience}
              onClick={() =>
                handleNavigation(`${ROUTES.EXPERIENCES}/${experience.id}`)
              }
            />
          ))}
        </View>
      </View>

      <View className="footer">
        <View className="footer-content">
          <View className="footer-text">信息平权平台 · 让职业发展不再迷茫</View>
          <View className="footer-desc">
            汇聚真实经验，构建公平的职业信息生态
          </View>
        </View>
      </View>
    </View>
  );
}
