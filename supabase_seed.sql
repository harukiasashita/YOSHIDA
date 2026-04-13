-- サービスメニューデータ
insert into services (id, name, price, duration, description, img, alt, sort_order) values
  ('aroma',    'Aroma Treatment',   '¥8,800〜',  '60 min', '厳選されたアロマオイルで全身をほぐす、至福のトリートメント。心身の緊張をほどきます。',             'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80', 'アロマトリートメント',     0),
  ('body',     'Body Massage',      '¥7,700〜',  '60 min', '筋肉の深部にアプローチし、コリや疲労をしっかりほぐします。日常の疲れをリセット。',                 'https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=600&q=80', '全身マッサージ',         1),
  ('facial',   'Facial Care',       '¥6,600〜',  '45 min', '肌に優しいオーガニック成分で、透明感とハリを引き出すフェイシャルトリートメント。',                   'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80', 'フェイシャルケア',       2),
  ('hotstone', 'Hot Stone',         '¥11,000〜', '75 min', '温かい玄武岩を使ったホットストーンマッサージ。体の芯から温め、深いリラックスへ。',                   'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&q=80', 'ホットストーン',         3),
  ('foot',     'Foot Reflexology',  '¥5,500〜',  '40 min', '足裏の反射区を丁寧にほぐすリフレクソロジー。全身の血行を促し、疲れをとります。',                     'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80', 'フットリフレクソロジー', 4),
  ('special',  'Special Course',    '¥18,700〜', '120 min','アロマ全身＋フェイシャル＋フットのフルコース。とことん癒されたい方へのご褒美プラン。',               'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=600&q=80', 'スペシャルコース',       5)
on conflict (id) do nothing;

-- デモ予約データ
insert into bookings (id, service, service_name, service_price, stylist, stylist_name, date, time, customer_name, customer_phone, customer_email, note, status, created_at) values
  ('BK001', 'aroma',    'Aroma Treatment',  '¥8,800〜',  'tanaka', '田中 美咲', current_date - 1, '10:00', '山田 花子', '090-1000-5000', 'demo0@example.com', '前回と同じ感じでお願いします', 'completed', now() - interval '10 days'),
  ('BK002', 'body',     'Body Massage',     '¥7,700〜',  'sato',   '佐藤 結衣', current_date - 1, '11:00', '鈴木 太郎', '090-1111-5222', 'demo1@example.com', '',                           'completed', now() - interval '9 days'),
  ('BK003', 'facial',   'Facial Care',      '¥6,600〜',  'kimura', '木村 あかり',current_date,     '10:00', '高橋 美香', '090-1222-5444', 'demo2@example.com', '前回と同じ感じでお願いします', 'confirmed', now() - interval '8 days'),
  ('BK004', 'hotstone', 'Hot Stone',        '¥11,000〜', 'any',    '指名なし',  current_date,     '11:00', '佐々木 翔', '090-1333-5666', 'demo3@example.com', '',                           'confirmed', now() - interval '7 days'),
  ('BK005', 'foot',     'Foot Reflexology', '¥5,500〜',  'tanaka', '田中 美咲', current_date,     '13:30', '中村 あい', '090-1444-5888', 'demo4@example.com', '前回と同じ感じでお願いします', 'confirmed', now() - interval '6 days'),
  ('BK006', 'special',  'Special Course',   '¥18,700〜', 'sato',   '佐藤 結衣', current_date + 1, '14:00', '小林 由美', '090-1555-5000', 'demo5@example.com', '',                           'confirmed', now() - interval '5 days'),
  ('BK007', 'aroma',    'Aroma Treatment',  '¥8,800〜',  'kimura', '木村 あかり',current_date + 1, '15:00', '松本 健',   '090-1666-5222', 'demo6@example.com', '前回と同じ感じでお願いします', 'confirmed', now() - interval '4 days'),
  ('BK008', 'body',     'Body Massage',     '¥7,700〜',  'any',    '指名なし',  current_date + 2, '10:00', '渡辺 さくら','090-1777-5444','demo7@example.com', '',                           'confirmed', now() - interval '3 days'),
  ('BK009', 'facial',   'Facial Care',      '¥6,600〜',  'tanaka', '田中 美咲', current_date + 2, '11:00', '山田 花子', '090-1888-5666', 'demo8@example.com', '前回と同じ感じでお願いします', 'confirmed', now() - interval '2 days'),
  ('BK010', 'hotstone', 'Hot Stone',        '¥11,000〜', 'sato',   '佐藤 結衣', current_date + 3, '13:30', '鈴木 太郎', '090-1999-5888', 'demo9@example.com', '',                           'confirmed', now() - interval '1 day'),
  ('BK011', 'foot',     'Foot Reflexology', '¥5,500〜',  'kimura', '木村 あかり',current_date + 3, '16:30', '高橋 美香', '090-1000-5000', 'demo10@example.com','前回と同じ感じでお願いします', 'confirmed', now()),
  ('BK012', 'special',  'Special Course',   '¥18,700〜', 'any',    '指名なし',  current_date + 4, '17:00', '佐々木 翔', '090-1111-5222', 'demo11@example.com','',                           'cancelled', now())
on conflict (id) do nothing;
