-- V2.0.1 learning media and flashcard reviews. Additive. No student rows are deleted.

alter table lessons add column if not exists video_url text not null default '';

create table if not exists card_reviews (
  user_id text not null,
  question_id integer not null references lesson_questions(id) on delete cascade,
  rating text not null,
  interval_days integer not null,
  next_review_at timestamptz not null,
  review_count integer not null default 1,
  updated_at timestamptz not null default now(),
  primary key (user_id, question_id)
);

create index if not exists card_reviews_due on card_reviews (user_id, next_review_at);
