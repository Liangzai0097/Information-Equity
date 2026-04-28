import { View, Text, Textarea, Input, Picker } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { useState } from 'react';
import TagBadge from '../../components/experiences/TagBadge';
import { EXPERIENCE_TYPES } from '../../utils/constants';
import './post.scss';

const typeOptions = [
  { id: 'internship', name: '实习经历' },
  { id: 'job', name: '工作经历' },
  { id: 'interview', name: '面试经验' },
  { id: 'study', name: '学习经验' },
];

const companySuggestions = [
  '字节跳动',
  '腾讯',
  '阿里巴巴',
  '美团',
  '拼多多',
  '华为',
  '快手',
  '网易',
  '小红书',
  '滴滴',
  '百度',
  '京东',
  '小米',
  'B站',
  '微博',
];

const tagSuggestions = [
  'Java',
  'Python',
  'Go',
  'C++',
  'JavaScript',
  '前端',
  '后端',
  '算法',
  '实习',
  '面试',
  '秋招',
  '春招',
  '内推',
  'Offer',
  '学习路线',
  '刷题',
  '项目经验',
  '简历',
];

export default function PostExperience() {
  const [form, setForm] = useState({
    type: 0,
    company: '',
    position: '',
    title: '',
    content: '',
    tags: [] as string[],
    isAnonymous: true,
  });
  const [showTagPicker, setShowTagPicker] = useState(false);

  const handleTypeChange = (e) => {
    setForm({ ...form, type: e.detail.value });
  };

  const handleCompanyChange = (e) => {
    setForm({ ...form, company: e.detail.value });
  };

  const handlePositionChange = (e) => {
    setForm({ ...form, position: e.detail.value });
  };

  const handleTitleChange = (e) => {
    setForm({ ...form, title: e.detail.value });
  };

  const handleContentChange = (e) => {
    setForm({ ...form, content: e.detail.value });
  };

  const toggleTag = (tag: string) => {
    const newTags = form.tags.includes(tag)
      ? form.tags.filter((t) => t !== tag)
      : [...form.tags, tag];
    setForm({ ...form, tags: newTags });
  };

  const toggleAnonymous = () => {
    setForm({ ...form, isAnonymous: !form.isAnonymous });
  };

  const handleSubmit = () => {
    if (!form.title.trim()) {
      Taro.showToast({ title: '请输入标题', icon: 'none' });
      return;
    }
    if (!form.content.trim()) {
      Taro.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    Taro.showLoading({ title: '发布中...' });
    setTimeout(() => {
      Taro.hideLoading();
      Taro.showToast({
        title: '发布成功',
        icon: 'success',
        duration: 1500,
      });
      setTimeout(() => {
        Taro.navigateBack();
      }, 1500);
    }, 1000);
  };

  const handleImageUpload = () => {
    Taro.showToast({
      title: '图片上传功能开发中',
      icon: 'none',
      duration: 1500,
    });
  };

  return (
    <View className="post-page">
      <View className="form-section">
        <View className="form-item">
          <Text className="form-label">经验类型 *</Text>
          <Picker mode="selector" range={typeOptions} rangeKey="name" onChange={handleTypeChange}>
            <View className="picker-value">
              <Text className="picker-text">{typeOptions[form.type].name}</Text>
              <Text className="picker-arrow">▼</Text>
            </View>
          </Picker>
        </View>

        {form.type !== 3 && (
          <>
            <View className="form-item">
              <Text className="form-label">公司名称</Text>
              <Input
                className="form-input"
                placeholder="请输入公司名称"
                value={form.company}
                onInput={handleCompanyChange}
              />
              {form.company === '' && (
                <View className="suggestions">
                  {companySuggestions.slice(0, 6).map((company) => (
                    <View
                      key={company}
                      className="suggestion-item"
                      onClick={() => setForm({ ...form, company })}
                    >
                      <Text className="suggestion-text">{company}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>

            <View className="form-item">
              <Text className="form-label">职位/岗位</Text>
              <Input
                className="form-input"
                placeholder="请输入职位名称"
                value={form.position}
                onInput={handlePositionChange}
              />
            </View>
          </>
        )}

        <View className="form-item">
          <Text className="form-label">标题 *</Text>
          <Input
            className="form-input"
            placeholder="给分享起个标题吧"
            value={form.title}
            onInput={handleTitleChange}
            maxlength={50}
          />
          <Text className="char-count">{form.title.length}/50</Text>
        </View>

        <View className="form-item form-item--full">
          <Text className="form-label">正文 *</Text>
          <Textarea
            className="form-textarea"
            placeholder="分享你的真实经验，帮助更多人&#10;&#10;可以包括：&#10;• 工作内容和项目经历&#10;• 技术栈和成长收获&#10;• 面试流程和准备建议&#10;• 团队氛围和生活体验"
            value={form.content}
            onInput={handleContentChange}
            maxlength={5000}
          />
          <Text className="char-count">{form.content.length}/5000</Text>
        </View>

        <View className="form-item">
          <Text className="form-label">添加标签</Text>
          <View className="tags-area">
            {form.tags.map((tag) => (
              <View key={tag} className="selected-tag" onClick={() => toggleTag(tag)}>
                <Text className="tag-text">{tag}</Text>
                <Text className="tag-close">×</Text>
              </View>
            ))}
            <View className="add-tag-btn" onClick={() => setShowTagPicker(!showTagPicker)}>
              <Text className="add-tag-text">+ 添加标签</Text>
            </View>
          </View>

          {showTagPicker && (
            <View className="tag-suggestions">
              {tagSuggestions
                .filter((t) => !form.tags.includes(t))
                .map((tag) => (
                  <View key={tag} className="tag-suggestion" onClick={() => toggleTag(tag)}>
                    <Text className="tag-suggestion-text">{tag}</Text>
                  </View>
                ))}
            </View>
          )}
        </View>

        <View className="form-item">
          <Text className="form-label">添加图片</Text>
          <View className="image-upload-area">
            <View className="upload-btn" onClick={handleImageUpload}>
              <Text className="upload-icon">📷</Text>
              <Text className="upload-text">添加图片</Text>
            </View>
          </View>
        </View>

        <View className="form-item form-item--row">
          <Text className="form-label">匿名发布</Text>
          <View
            className={`toggle-switch ${form.isAnonymous ? 'toggle-switch--on' : ''}`}
            onClick={toggleAnonymous}
          >
            <View className="toggle-circle" />
          </View>
        </View>
      </View>

      <View className="submit-section">
        <View className="tips">
          <Text className="tips-text">💡 发布前请确保内容真实，保护隐私信息</Text>
        </View>
        <View
          className={`submit-btn ${form.title.trim() && form.content.trim() ? 'submit-btn--active' : ''}`}
          onClick={handleSubmit}
        >
          <Text className="submit-text">发布经验</Text>
        </View>
      </View>
    </View>
  );
}
