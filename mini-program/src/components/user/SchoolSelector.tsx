import { View, Picker } from '@tarojs/components';
import { useState } from 'react';
import './SchoolSelector.scss';

interface SchoolSelectorProps {
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const SCHOOLS = [
  '清华大学',
  '北京大学',
  '浙江大学',
  '上海交通大学',
  '复旦大学',
  '南京大学',
  '中国科学技术大学',
  '武汉大学',
  '华中科技大学',
  '中山大学',
  '西安交通大学',
  '哈尔滨工业大学',
  '北京航空航天大学',
  '同济大学',
  '南开大学',
  '天津大学',
  '东南大学',
  '华东师范大学',
  '厦门大学',
  '山东大学',
];

export default function SchoolSelector({
  value,
  onChange,
  placeholder = '请选择学校',
}: SchoolSelectorProps) {
  const [selected, setSelected] = useState(value || '');

  const handlePickerChange = (e) => {
    const index = e.detail.value;
    const selectedSchool = SCHOOLS[index];
    setSelected(selectedSchool);
    onChange(selectedSchool);
  };

  const selectedIndex = SCHOOLS.indexOf(selected);

  return (
    <Picker
      mode="selector"
      range={SCHOOLS}
      value={selectedIndex >= 0 ? selectedIndex : 0}
      onChange={handlePickerChange}
    >
      <View className={`school-selector ${!selected ? 'school-selector--placeholder' : ''}`}>
        <View className="school-selector__content">
          <View className="school-selector__value">{selected || placeholder}</View>
          <View className="school-selector__arrow">▼</View>
        </View>
      </View>
    </Picker>
  );
}
