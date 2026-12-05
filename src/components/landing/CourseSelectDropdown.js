'use client';

import { useEffect, useRef, useState } from 'react';
import { DewIcon } from '@/components/dewskill/DewIcon';

const OPTION_ICON_NAMES = {
  'grad-cap': 'GraduationCap',
  award: 'Certificate',
  laptop: 'Student',
  briefcase: 'Briefcase',
  cert: 'Exam',
  mentor: 'UsersThree',
};

/**
 * Custom Dropdown chọn khóa học theo phong cách Dewdrop Glass (thay thế thẻ select native).
 * Hỗ trợ click outside, phím mũi tên lên/xuống, Home/End, Enter/Space và Escape.
 */
export default function CourseSelectDropdown({
  options = [],
  value,
  onChange,
  ariaLabel = 'Chương trình quan tâm',
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openUpward, setOpenUpward] = useState(false);

  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  const computeDirection = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect || typeof window === 'undefined') {
      setOpenUpward(false);
      return;
    }
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    setOpenUpward(spaceBelow < 300 && spaceAbove > spaceBelow);
  };

  const selectedIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value),
  );
  const selectedOption = options[selectedIndex] || options[0] || { value: '', iconKey: 'grad-cap' };
  const selectedIconName = OPTION_ICON_NAMES[selectedOption.iconKey] || 'GraduationCap';

  useEffect(() => {
    setActiveIndex(selectedIndex);
  }, [selectedIndex]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const selectByIndex = (idx) => {
    const picked = options[idx];
    if (picked && onChange) {
      onChange(picked.value);
    }
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (options.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!isOpen) {
        computeDirection();
        setActiveIndex(selectedIndex);
        setIsOpen(true);
      } else {
        setActiveIndex((prev) => (prev + 1) % options.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isOpen) {
        computeDirection();
        setActiveIndex(selectedIndex);
        setIsOpen(true);
      } else {
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
      }
    } else if (event.key === 'Home' && isOpen) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === 'End' && isOpen) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (!isOpen) {
        computeDirection();
        setActiveIndex(selectedIndex);
        setIsOpen(true);
      } else {
        selectByIndex(activeIndex);
      }
    } else if (event.key === 'Escape' && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (event.key === 'Tab' && isOpen) {
      setIsOpen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative ${isOpen ? 'z-40' : 'z-10'}`}
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls="course-select-listbox"
        aria-label={ariaLabel}
        onClick={() => {
          if (!isOpen) {
            computeDirection();
            setActiveIndex(selectedIndex);
          }
          setIsOpen((prev) => !prev);
        }}
        className={`w-full rounded-full px-5 py-3.5 flex items-center justify-between gap-3 text-[14px] font-medium text-[#0F172A] transition-all duration-200 cursor-pointer focus:outline-none backdrop-blur-md ${
          isOpen
            ? 'bg-white border border-emerald-400 ring-4 ring-emerald-100 shadow-[0_8px_20px_-4px_rgba(16,185,129,0.18)]'
            : 'bg-white/75 border border-emerald-100/90 hover:bg-white/95 hover:border-emerald-300 shadow-[inset_0_2px_5px_rgba(14,165,233,0.06),0_1px_0_rgba(255,255,255,0.9)]'
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <DewIcon
            name={selectedIconName}
            weight="duotone"
            size={18}
            color="var(--dew-primary-600)"
          />
          <span className="truncate text-left font-medium text-[#0F172A]">
            {selectedOption.value}
          </span>
        </span>

        <DewIcon
          name="CaretDown"
          weight="bold"
          size={16}
          color="var(--dew-primary-600)"
          className={`transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen ? (
        <div
          id="course-select-listbox"
          role="listbox"
          aria-label={ariaLabel}
          className={`mega-enter absolute left-0 right-0 z-50 max-h-[340px] overflow-y-auto rounded-[22px] bg-white border border-emerald-100/90 shadow-[0_20px_44px_rgba(4,120,87,0.18),0_6px_16px_rgba(14,165,233,0.10),inset_0_1.5px_0_#FFFFFF] p-2 space-y-1 ${
            openUpward ? 'bottom-full mb-2' : 'top-full mt-2'
          }`}
        >
          {options.map((opt, idx) => {
            const iconName = OPTION_ICON_NAMES[opt.iconKey] || 'GraduationCap';
            const isSelected = opt.value === selectedOption.value;
            const isHighlighted = idx === activeIndex && !isSelected;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => selectByIndex(idx)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 rounded-xl text-left text-[14px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#F0FDF4] text-[#15803D] font-semibold'
                    : isHighlighted
                      ? 'bg-slate-50 text-[#0F172A] font-medium'
                      : 'text-[#475569] font-normal hover:bg-slate-50 hover:text-[#0F172A]'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <DewIcon
                    name={iconName}
                    weight="duotone"
                    size={18}
                    color={isSelected ? 'var(--dew-primary-600)' : '#64748B'}
                  />
                  <span className="leading-snug">{opt.value}</span>
                </span>

                {isSelected ? (
                  <DewIcon
                    name="CheckCircle"
                    weight="fill"
                    size={18}
                    className="text-emerald-500 shrink-0"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
