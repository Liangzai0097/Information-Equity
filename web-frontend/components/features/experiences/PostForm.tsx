'use client';

import clsx from 'clsx';
import { useState, useRef } from 'react';
import { FiUpload, FiX, FiEye, FiEdit3, FiImage } from 'react-icons/fi';

import { CHINESE_TECH_COMPANIES } from '@shared/constants';

type ExperienceType = '面试经历' | '实习经历' | '项目经验' | '职场感悟' | '学习心得';

interface PostFormProps {
  onSubmit?: (data: PostFormData) => void;
}

export interface PostFormData {
  type: ExperienceType;
  company: string;
  position: string;
  title: string;
  content: string;
  tags: string[];
  isAnonymous: boolean;
  images: File[];
}

const EXPERIENCE_TYPES: ExperienceType[] = [
  '面试经历',
  '实习经历',
  '项目经验',
  '职场感悟',
  '学习心得',
];

const MAX_CONTENT_LENGTH = 10000;
const MAX_IMAGES = 9;

export default function PostForm({ onSubmit }: PostFormProps) {
  const [type, setType] = useState<ExperienceType>('实习经历');
  const [company, setCompany] = useState('');
  const [showCompanySuggestions, setShowCompanySuggestions] = useState(false);
  const [position, setPosition] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [previewMode, setPreviewMode] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredCompanies = CHINESE_TECH_COMPANIES.filter((c) =>
    c.toLowerCase().includes(company.toLowerCase())
  ).slice(0, 5);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = '请输入标题';
    } else if (title.length > 100) {
      newErrors.title = '标题不能超过100个字符';
    }

    if (!content.trim()) {
      newErrors.content = '请输入内容';
    } else if (content.length > MAX_CONTENT_LENGTH) {
      newErrors.content = `内容不能超过${MAX_CONTENT_LENGTH}个字符`;
    }

    if (tags.length === 0) {
      newErrors.tags = '请至少添加一个标签';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit?.({
      type,
      company,
      position,
      title,
      content,
      tags,
      isAnonymous,
      images,
    });
  };

  const handleAddTag = () => {
    const tag = tagInput.trim();
    if (tag && !tags.includes(tag) && tags.length < 5) {
      setTags((prev) => [...prev, tag]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImages = [...images, ...files].slice(0, MAX_IMAGES);
    setImages(newImages);
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const readingTime = Math.ceil(content.length / 400);

  return (
    <div className="bg-white rounded-2xl border border-border-primary shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-6 border-b border-border-secondary">
        <h2 className="text-lg font-semibold text-text-primary">
          {previewMode ? '预览' : '撰写经验分享'}
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewMode(false)}
            className={clsx(
              'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
              !previewMode
                ? 'bg-primary-100 text-primary-700'
                : 'text-text-secondary hover:bg-neutral-100'
            )}
          >
            <FiEdit3 className="w-4 h-4" />
            编辑
          </button>
          <button
            type="button"
            onClick={() => setPreviewMode(true)}
            className={clsx(
              'flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all',
              previewMode
                ? 'bg-primary-100 text-primary-700'
                : 'text-text-secondary hover:bg-neutral-100'
            )}
          >
            <FiEye className="w-4 h-4" />
            预览
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="p-6 space-y-6">
          {previewMode ? (
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center px-3 py-1.5 bg-primary-100 text-primary-700 text-sm rounded-lg font-medium">
                  {type}
                </span>
                {company && (
                  <span className="text-text-secondary text-sm">{company}</span>
                )}
                {position && (
                  <span className="text-text-tertiary text-sm">· {position}</span>
                )}
              </div>

              <h1 className="text-2xl font-bold text-text-primary">
                {title || '未填写标题'}
              </h1>

              <div className="flex items-center gap-4 text-sm text-text-tertiary">
                <span>{readingTime} 分钟阅读</span>
                <span>{isAnonymous ? '匿名发布' : '实名发布'}</span>
              </div>

              <div className="prose prose-neutral max-w-none">
                {content.split('\n').map((paragraph, index) => (
                  <p key={index} className="mb-4 text-text-primary leading-relaxed whitespace-pre-wrap">
                    {paragraph || '\u00A0'}
                  </p>
                ))}
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center px-3 py-1.5 bg-primary-50 text-primary-700 text-sm rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  类型 <span className="text-error-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={clsx(
                        'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                        type === t
                          ? 'bg-primary-500 text-white'
                          : 'bg-neutral-100 text-text-secondary hover:bg-neutral-200'
                      )}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  公司名称
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    onFocus={() => setShowCompanySuggestions(true)}
                    onBlur={() => setTimeout(() => setShowCompanySuggestions(false), 200)}
                    placeholder="输入或选择公司名称"
                    className="w-full px-4 py-3 bg-white border border-border-primary rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                  />
                  {showCompanySuggestions && filteredCompanies.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-border-primary rounded-xl shadow-lg overflow-hidden">
                      {filteredCompanies.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => {
                            setCompany(c);
                            setShowCompanySuggestions(false);
                          }}
                          className="w-full px-4 py-2 text-left text-sm text-text-primary hover:bg-primary-50 transition-colors"
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  职位/岗位
                </label>
                <input
                  type="text"
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  placeholder="例如：后端开发实习生"
                  className="w-full px-4 py-3 bg-white border border-border-primary rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  标题 <span className="text-error-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="给你的经验分享起个标题"
                  className={clsx(
                    'w-full px-4 py-3 bg-white border rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 transition-all',
                    errors.title
                      ? 'border-error-500 focus:ring-error-100'
                      : 'border-border-primary focus:border-primary-500 focus:ring-primary-100'
                  )}
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-error-500">{errors.title}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  内容 <span className="text-error-500">*</span>
                </label>
                <div className="relative">
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="分享你的经验、心得、感悟..."
                    rows={12}
                    className={clsx(
                      'w-full px-4 py-3 bg-white border rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 transition-all resize-none',
                      errors.content
                        ? 'border-error-500 focus:ring-error-100'
                        : 'border-border-primary focus:border-primary-500 focus:ring-primary-100'
                    )}
                  />
                  <div className="absolute bottom-3 right-3 text-xs text-text-tertiary">
                    {content.length} / {MAX_CONTENT_LENGTH}
                  </div>
                </div>
                {errors.content && (
                  <p className="mt-1 text-sm text-error-500">{errors.content}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  标签 <span className="text-error-500">*</span>
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary-100 text-primary-700 text-sm rounded-lg"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-primary-900"
                      >
                        <FiX className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    placeholder="输入标签后按回车添加"
                    className="flex-1 px-4 py-2 bg-white border border-border-primary rounded-xl text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-all text-sm"
                    disabled={tags.length >= 5}
                  />
                  <button
                    type="button"
                    onClick={handleAddTag}
                    disabled={!tagInput.trim() || tags.length >= 5}
                    className={clsx(
                      'px-4 py-2 rounded-xl text-sm font-medium transition-all',
                      tagInput.trim() && tags.length < 5
                        ? 'bg-primary-500 text-white hover:bg-primary-600'
                        : 'bg-neutral-200 text-text-tertiary cursor-not-allowed'
                    )}
                  >
                    添加
                  </button>
                </div>
                {errors.tags && (
                  <p className="mt-1 text-sm text-error-500">{errors.tags}</p>
                )}
                <p className="mt-1 text-xs text-text-tertiary">
                  最多添加5个标签，例如：字节跳动、Java后端、面试经验
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  图片上传
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                  {images.map((file, index) => (
                    <div
                      key={index}
                      className="relative aspect-square bg-neutral-100 rounded-xl overflow-hidden group"
                    >
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`上传图片 ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="absolute top-1 right-1 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <FiX className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                  {images.length < MAX_IMAGES && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="aspect-square bg-neutral-50 border-2 border-dashed border-border-primary rounded-xl flex flex-col items-center justify-center gap-1 text-text-tertiary hover:border-primary-300 hover:text-primary-600 transition-all"
                    >
                      <FiImage className="w-6 h-6" />
                      <span className="text-xs">添加图片</span>
                    </button>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <p className="mt-2 text-xs text-text-tertiary">
                  最多上传{MAX_IMAGES}张图片，支持 JPG、PNG、GIF 格式
                </p>
              </div>

              <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                <div>
                  <div className="font-medium text-text-primary">匿名发布</div>
                  <div className="text-sm text-text-secondary">
                    开启后，其他用户将看不到你的真实身份
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAnonymous(!isAnonymous)}
                  className={clsx(
                    'relative w-12 h-6 rounded-full transition-colors',
                    isAnonymous ? 'bg-primary-500' : 'bg-neutral-300'
                  )}
                >
                  <span
                    className={clsx(
                      'absolute top-1 w-4 h-4 bg-white rounded-full transition-transform',
                      isAnonymous ? 'translate-x-7' : 'translate-x-1'
                    )}
                  />
                </button>
              </div>
            </>
          )}
        </div>

        <div className="p-6 border-t border-border-secondary bg-neutral-50">
          <button
            type="submit"
            className="w-full py-3 bg-primary-500 text-white font-semibold rounded-xl hover:bg-primary-600 transition-all shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30"
          >
            发布经验分享
          </button>
        </div>
      </form>
    </div>
  );
}
