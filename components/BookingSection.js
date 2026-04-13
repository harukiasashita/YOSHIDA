'use client';

import { useState, useEffect, useRef } from 'react';
import { STYLIST_MAP, TIME_SLOTS, DAY_NAMES } from '../lib/data';
import { fetchServices } from '../lib/servicesApi';
import { createBooking } from '../lib/bookingsApi';

// ---- Calendar sub-component ----
function BookingCalendar({ onDateSelect, selectedDate }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [calDate, setCalDate] = useState(new Date());

  const year = calDate.getFullYear();
  const month = calDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCalDate((d) => {
      const next = new Date(d);
      next.setMonth(next.getMonth() - 1);
      return next;
    });
  };
  const nextMonth = () => {
    setCalDate((d) => {
      const next = new Date(d);
      next.setMonth(next.getMonth() + 1);
      return next;
    });
  };

  const toDateStr = (y, m, d) =>
    `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`e${i}`} className="cal-day empty" />);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const dow = date.getDay();
    const isPast = date < today;
    const isTuesday = dow === 2;
    const dateStr = toDateStr(year, month, d);
    const isToday = date.getTime() === today.getTime();
    const isSelected = dateStr === selectedDate;

    let cls = 'cal-day';
    if (dow === 0) cls += ' sunday';
    if (dow === 6) cls += ' saturday';
    if (isPast || isTuesday) cls += ' disabled';
    if (isToday) cls += ' today';
    if (isSelected) cls += ' selected';

    days.push(
      <button
        key={d}
        type="button"
        className={cls}
        disabled={isPast || isTuesday}
        onClick={() => {
          if (!isPast && !isTuesday) onDateSelect(dateStr);
        }}
      >
        {d}
      </button>
    );
  }

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button type="button" className="cal-nav" onClick={prevMonth}>‹</button>
        <span className="cal-month">{`${year}年 ${month + 1}月`}</span>
        <button type="button" className="cal-nav" onClick={nextMonth}>›</button>
      </div>
      <div className="calendar-weekdays">
        {DAY_NAMES.map((d) => <span key={d}>{d}</span>)}
      </div>
      <div className="calendar-days">{days}</div>
    </div>
  );
}

// ---- TimeSlots sub-component ----
function TimeSlotPicker({ selectedDate, selectedTime, onTimeSelect }) {
  if (!selectedDate) {
    return (
      <div className="time-slots-container">
        <h4 className="time-slots-label">時間を選択</h4>
        <div className="time-slots">
          <p className="time-placeholder">日付を選択してください</p>
        </div>
      </div>
    );
  }

  const [y, m, d] = selectedDate.split('-').map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const selDateObj = new Date(y, m - 1, d);
  const isToday = selDateObj.getTime() === today.getTime();
  const now = new Date();

  const seed = y * 10000 + (m - 1) * 100 + d;
  const unavailable = new Set();
  for (let i = 0; i < 4; i++) {
    unavailable.add(TIME_SLOTS[(seed * (i + 3) + i * 7) % TIME_SLOTS.length]);
  }

  return (
    <div className="time-slots-container">
      <h4 className="time-slots-label">時間を選択</h4>
      <div className="time-slots">
        {TIME_SLOTS.map((time) => {
          const [h, min] = time.split(':').map(Number);
          const isPast =
            isToday &&
            (h < now.getHours() || (h === now.getHours() && min <= now.getMinutes()));
          const isUnavail = isPast || unavailable.has(time);
          let cls = 'time-slot';
          if (isUnavail) cls += ' unavailable';
          else if (time === selectedTime) cls += ' selected';

          return (
            <button
              key={time}
              type="button"
              className={cls}
              disabled={isUnavail}
              onClick={() => { if (!isUnavail) onTimeSelect(time); }}
            >
              {time}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---- Summary ----
function BookingSummary({ service, stylist, date, time, serviceMap }) {
  if (!service || !date || !time) return null;
  const svc = serviceMap[service];
  if (!svc) return null;
  const [y, m, d] = date.split('-');
  const dateObj = new Date(+y, +m - 1, +d);
  const dayName = DAY_NAMES[dateObj.getDay()];

  return (
    <div className="booking-summary">
      <h4>ご予約内容</h4>
      <div className="summary-row">
        <span className="summary-label">メニュー</span>
        <span className="summary-value">{svc.name} ({svc.duration})</span>
      </div>
      <div className="summary-row">
        <span className="summary-label">料金</span>
        <span className="summary-value">{svc.price}</span>
      </div>
      <div className="summary-row">
        <span className="summary-label">スタイリスト</span>
        <span className="summary-value">{STYLIST_MAP[stylist]}</span>
      </div>
      <div className="summary-row">
        <span className="summary-label">日時</span>
        <span className="summary-value">
          {y}年{+m}月{+d}日({dayName}) {time}
        </span>
      </div>
    </div>
  );
}

// ---- Main BookingSection ----
export default function BookingSection({ onBookingSuccess }) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState('');
  const [stylist, setStylist] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [services, setServices] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  // id => service オブジェクトのマップ
  const serviceMap = Object.fromEntries(services.map((s) => [s.id, s]));

  const headerRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    fetchServices().then(setServices).catch(console.error);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    if (formRef.current) observer.observe(formRef.current);
    return () => observer.disconnect();
  }, []);

  const nextStep = () => {
    if (step === 1) {
      if (!service || !stylist) {
        alert('メニューとスタイリストを選択してください');
        return;
      }
    }
    if (step === 2) {
      if (!selectedDate || !selectedTime) {
        alert('日時を選択してください');
        return;
      }
    }
    setStep((s) => s + 1);
  };

  const prevStep = () => setStep((s) => s - 1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !phone || !email) {
      alert('必須項目をご入力ください');
      return;
    }

    const svc = serviceMap[service];
    const booking = {
      id: 'BK' + Date.now().toString(36).toUpperCase(),
      service,
      serviceName: svc?.name || service,
      servicePrice: svc?.price || '',
      stylist,
      stylistName: STYLIST_MAP[stylist],
      date: selectedDate,
      time: selectedTime,
      customerName: name,
      customerPhone: phone,
      customerEmail: email,
      note,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    };

    setSubmitting(true);
    try {
      const saved = await createBooking(booking);
      onBookingSuccess(saved);
      setStep(1);
      setService('');
      setStylist('');
      setSelectedDate('');
      setSelectedTime('');
      setName('');
      setPhone('');
      setEmail('');
      setNote('');
    } catch (err) {
      alert('予約の送信に失敗しました: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const stepClass = (n) => {
    if (n === step) return 'step active';
    if (n < step) return 'step completed';
    return 'step';
  };

  return (
    <section className="booking section" id="booking">
      <div className="booking-bg">
        <img
          src="https://images.unsplash.com/photo-1559599101-f09722fb4948?w=1920&q=80"
          alt=""
          loading="lazy"
        />
      </div>
      <div className="booking-overlay"></div>
      <div className="container">
        <div className="section-header reveal-up" ref={headerRef}>
          <span className="section-label light">Reservation</span>
          <h2 className="section-title light">ご予約</h2>
          <p className="section-desc light">24時間オンラインでご予約いただけます</p>
        </div>
        <div className="booking-form-container reveal-up" ref={formRef}>
          <form className="booking-form" onSubmit={handleSubmit}>
            {/* Step Indicator */}
            <div className="form-steps">
              <div className={stepClass(1)} data-step="1"><span>1</span>メニュー</div>
              <div className="step-line"></div>
              <div className={stepClass(2)} data-step="2"><span>2</span>日時</div>
              <div className="step-line"></div>
              <div className={stepClass(3)} data-step="3"><span>3</span>お客様情報</div>
            </div>

            {/* Step 1 */}
            <div className={`form-panel${step === 1 ? ' active' : ''}`}>
              <h3 className="form-panel-title">メニューを選択してください</h3>
              <div className="service-select-grid">
                {services.map((svc) => (
                  <label className="service-option" key={svc.id}>
                    <input
                      type="radio"
                      name="service"
                      value={svc.id}
                      checked={service === svc.id}
                      onChange={() => setService(svc.id)}
                    />
                    <div className="service-option-card">
                      <span className="service-option-name">{svc.name}</span>
                      <span className="service-option-detail">
                        {svc.duration} / {svc.price}
                      </span>
                    </div>
                  </label>
                ))}
              </div>

              <h3 className="form-panel-title" style={{ marginTop: '2rem' }}>
                セラピストを選択
              </h3>
              <div className="stylist-select-grid">
                <label className="stylist-option">
                  <input
                    type="radio"
                    name="stylist"
                    value="tanaka"
                    checked={stylist === 'tanaka'}
                    onChange={() => setStylist('tanaka')}
                  />
                  <div className="stylist-option-card">
                    <img
                      src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&q=80"
                      alt=""
                    />
                    <span>田中 美咲</span>
                  </div>
                </label>
                <label className="stylist-option">
                  <input
                    type="radio"
                    name="stylist"
                    value="sato"
                    checked={stylist === 'sato'}
                    onChange={() => setStylist('sato')}
                  />
                  <div className="stylist-option-card">
                    <img
                      src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80"
                      alt=""
                    />
                    <span>佐藤 結衣</span>
                  </div>
                </label>
                <label className="stylist-option">
                  <input
                    type="radio"
                    name="stylist"
                    value="kimura"
                    checked={stylist === 'kimura'}
                    onChange={() => setStylist('kimura')}
                  />
                  <div className="stylist-option-card">
                    <img
                      src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&q=80"
                      alt=""
                    />
                    <span>木村 あかり</span>
                  </div>
                </label>
                <label className="stylist-option">
                  <input
                    type="radio"
                    name="stylist"
                    value="any"
                    checked={stylist === 'any'}
                    onChange={() => setStylist('any')}
                  />
                  <div className="stylist-option-card">
                    <div className="stylist-any-icon">✦</div>
                    <span>指名なし</span>
                  </div>
                </label>
              </div>
              <button type="button" className="form-btn next-btn" onClick={nextStep}>
                次へ →
              </button>
            </div>

            {/* Step 2 */}
            <div className={`form-panel${step === 2 ? ' active' : ''}`}>
              <h3 className="form-panel-title">ご希望の日時を選択してください</h3>
              <BookingCalendar
                onDateSelect={(date) => {
                  setSelectedDate(date);
                  setSelectedTime('');
                }}
                selectedDate={selectedDate}
              />
              <TimeSlotPicker
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onTimeSelect={setSelectedTime}
              />
              <div className="form-btn-group">
                <button type="button" className="form-btn back-btn" onClick={prevStep}>
                  ← 戻る
                </button>
                <button type="button" className="form-btn next-btn" onClick={nextStep}>
                  次へ →
                </button>
              </div>
            </div>

            {/* Step 3 */}
            <div className={`form-panel${step === 3 ? ' active' : ''}`}>
              <h3 className="form-panel-title">お客様情報をご入力ください</h3>
              <div className="form-fields">
                <div className="form-group">
                  <label htmlFor="customerName">
                    お名前 <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="customerName"
                    placeholder="山田 花子"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="customerPhone">
                    電話番号 <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    id="customerPhone"
                    placeholder="090-1234-5678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="customerEmail">
                    メールアドレス <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="customerEmail"
                    placeholder="hanako@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="customerNote">ご要望・備考</label>
                  <textarea
                    id="customerNote"
                    rows="3"
                    placeholder="ご希望のコースやお体のお悩みがございましたらご記入ください"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                </div>
              </div>
              <BookingSummary
                service={service}
                stylist={stylist}
                date={selectedDate}
                time={selectedTime}
                serviceMap={serviceMap}
              />
              <div className="form-btn-group">
                <button type="button" className="form-btn back-btn" onClick={prevStep}>
                  ← 戻る
                </button>
                <button type="submit" className="form-btn submit-btn" disabled={submitting}>
                  {submitting ? '送信中...' : '予約を確定する'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
