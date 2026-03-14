import { useState } from 'react';
import type { GroupDining } from '../../types';
import BottomSheet from '../BottomSheet';

interface LaunchGroupSheetProps {
  isOpen: boolean;
  onClose: () => void;
  schoolId: string;
  onLaunch: (group: GroupDining) => void;
}

const typeOptions = ['火锅局', '烧烤局', '下午茶', '小聚餐', '夜宵局', '约饭局', '社团聚餐'];
const dateOptions = ['今晚', '明天', '周五', '周六', '周日'];
const budgetOptions = ['30元内', '40元内', '50元内', '60元内', '80元内'];
const headcountOptions = [2, 3, 4, 5, 6, 8, 10];

function generateInviteCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

let groupIdCounter = 100;

export default function LaunchGroupSheet({ isOpen, onClose, schoolId, onLaunch }: LaunchGroupSheetProps) {
  const [type, setType] = useState(typeOptions[0]);
  const [date, setDate] = useState(dateOptions[0]);
  const [time, setTime] = useState('19:00');
  const [budget, setBudget] = useState(budgetOptions[2]);
  const [headcount, setHeadcount] = useState(4);
  const [enableVoting, setEnableVoting] = useState(true);
  const [preferRideCoupon, setPreferRideCoupon] = useState(false);
  const [preferGroupDeal, setPreferGroupDeal] = useState(false);

  const handleSubmit = () => {
    groupIdCounter++;
    const newGroup: GroupDining = {
      id: `G${groupIdCounter}`,
      type,
      time,
      date,
      schoolId,
      budget,
      headcount,
      enableVoting,
      preferRideCoupon,
      preferGroupDeal,
      inviteCode: generateInviteCode(),
      creatorName: '我',
      status: enableVoting ? 'voting' : 'waiting',
      members: ['我'],
      votes: {},
    };
    onLaunch(newGroup);
    onClose();
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} maxHeight="85vh">
      <h2 className="text-lg font-bold text-text-main mb-4 text-center">发起组局</h2>

      {/* Type */}
      <div className="mb-4">
        <h4 className="text-sm font-bold text-text-main mb-2">类型</h4>
        <div className="flex flex-wrap gap-2">
          {typeOptions.map((t) => (
            <button
              key={t}
              className={`px-3 py-1.5 rounded-tag text-xs font-medium transition-all ${
                type === t ? 'bg-primary text-text-main' : 'bg-gray-50 text-text-secondary border border-border'
              }`}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Date + Time */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <h4 className="text-sm font-bold text-text-main mb-2">日期</h4>
          <div className="flex flex-wrap gap-1.5">
            {dateOptions.map((d) => (
              <button
                key={d}
                className={`px-2.5 py-1 rounded-tag text-xs font-medium transition-all ${
                  date === d ? 'bg-primary text-text-main' : 'bg-gray-50 text-text-secondary border border-border'
                }`}
                onClick={() => setDate(d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-bold text-text-main mb-2">时间</h4>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-3 py-1.5 bg-gray-50 rounded-card border border-border text-sm text-text-main"
          />
        </div>
      </div>

      {/* Budget */}
      <div className="mb-4">
        <h4 className="text-sm font-bold text-text-main mb-2">人均预算</h4>
        <div className="flex flex-wrap gap-2">
          {budgetOptions.map((b) => (
            <button
              key={b}
              className={`px-3 py-1.5 rounded-tag text-xs font-medium transition-all ${
                budget === b ? 'bg-primary text-text-main' : 'bg-gray-50 text-text-secondary border border-border'
              }`}
              onClick={() => setBudget(b)}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Headcount */}
      <div className="mb-4">
        <h4 className="text-sm font-bold text-text-main mb-2">人数</h4>
        <div className="flex flex-wrap gap-2">
          {headcountOptions.map((h) => (
            <button
              key={h}
              className={`px-3 py-1.5 rounded-tag text-xs font-medium transition-all ${
                headcount === h ? 'bg-primary text-text-main' : 'bg-gray-50 text-text-secondary border border-border'
              }`}
              onClick={() => setHeadcount(h)}
            >
              {h}人
            </button>
          ))}
        </div>
      </div>

      {/* Toggle switches */}
      <div className="space-y-3 mb-6">
        <ToggleRow label="开启菜系投票" sublabel="大家投票决定吃什么" value={enableVoting} onChange={setEnableVoting} />
        <ToggleRow label="推荐打车券" sublabel="聚餐出行更省" value={preferRideCoupon} onChange={setPreferRideCoupon} />
        <ToggleRow label="推荐聚餐优惠" sublabel="多人套餐/满减" value={preferGroupDeal} onChange={setPreferGroupDeal} />
      </div>

      <button
        className="w-full py-3 bg-primary text-text-main font-bold rounded-card hover:bg-primary-hover transition-colors text-base"
        onClick={handleSubmit}
      >
        创建组局
      </button>
    </BottomSheet>
  );
}

function ToggleRow({
  label,
  sublabel,
  value,
  onChange,
}: {
  label: string;
  sublabel: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <span className="text-sm font-medium text-text-main">{label}</span>
        <p className="text-[11px] text-text-secondary">{sublabel}</p>
      </div>
      <button
        className={`w-10 h-6 rounded-full transition-colors relative ${
          value ? 'bg-primary' : 'bg-gray-200'
        }`}
        onClick={() => onChange(!value)}
      >
        <div
          className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
            value ? 'translate-x-[18px]' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}
