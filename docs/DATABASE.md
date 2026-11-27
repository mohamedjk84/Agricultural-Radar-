# Database schema draft

## Tables
- districts(id, name, name_en, coordinates)
- crops(id, name_ar, scientific_name, district_id, season, source_id, review_status)
- animals(id, name_ar, category, district_id, source_id, review_status)
- sources(id, title, organization, url, kind, publish_date, collected_at, license, approved)
- professionals(id, user_id, type, specialization, district_id, verified, contact_visibility)
- jobs(id, title, organization, district_id, description, status, created_at)
- messages(id, sender_id, receiver_id, subject, body, created_at)
- agent_runs(id, agent_name, task_type, input_summary, result, status, source_ids, reviewer_id, created_at)
- expert_reviews(id, agent_run_id, reviewer_id, decision, notes, reviewed_at)
