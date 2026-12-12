-- 0002: the New Zealand cash ban replaces the old cash-CDD rule.
--
-- Since 11 May 2023 a person in trade must not buy or sell a motor vehicle
-- by a cash transaction, or a series of related cash transactions, totalling
-- NZ$10,000 or more. Customer due diligence does not make it lawful.
-- Sources: Anti-Money Laundering and Countering Financing of Terrorism Act
-- 2009 s 67A (inserted by the Criminal Activity Intervention Legislation Act
-- 2023); the $10,000 figure is reg 5AC of the AML/CFT (Definitions)
-- Regulations 2011, in force 11 May 2023 (SL 2023/50). Cash includes
-- bearer-negotiable instruments such as cheques (s 5; DIA guidance).
--
-- The limit is the law, so it now lives in the CLI as a constant, not in
-- settings. v_settings keeps its old cash_cdd_threshold_cents column so no
-- view has to be dropped; nothing reads it any more.

-- How the deposit was paid, so a cash deposit counts toward the limit with
-- the cash taken at delivery.
alter table deals add column if not exists deposit_method text;  -- cash | cheque | eft | card | finance

comment on column deals.cdd_completed_on is
  'Legacy: customer due diligence date from the pre-11 May 2023 cash rule. Nothing reads it now; cash of NZ$10,000 or more on a vehicle is refused outright (AML/CFT Act 2009 s 67A).';

-- The old threshold setting could be raised to let cash through. It goes.
delete from settings where key = 'cash_cdd_threshold_cents';
