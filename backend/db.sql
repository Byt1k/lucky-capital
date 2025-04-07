CREATE TABLE IF NOT EXISTS "__EFMigrationsHistory" (
    "MigrationId" character varying(150) NOT NULL,
    "ProductVersion" character varying(32) NOT NULL,
    CONSTRAINT "PK___EFMigrationsHistory" PRIMARY KEY ("MigrationId")
);

START TRANSACTION;

CREATE TABLE accounts (
    "Id" uuid NOT NULL,
    "AccountId" integer NOT NULL,
    "Role" integer NOT NULL,
    "Name" character varying(64) NOT NULL,
    "Email" character varying(64) NOT NULL,
    "TelegramUsername" character varying(64) NOT NULL,
    "TimezoneOffset" integer NOT NULL,
    "PreferredCulture" integer NOT NULL,
    "IsDisabled" boolean NOT NULL,
    "CreatedAtUtc" timestamp with time zone NOT NULL,
    "ModifiedAtUtc" timestamp with time zone,
    CONSTRAINT "PK_accounts" PRIMARY KEY ("Id")
);

CREATE TABLE accounts_view (
    "Id" uuid NOT NULL,
    "AccountId" integer NOT NULL,
    "Role" text NOT NULL,
    "Name" character varying(64) NOT NULL,
    "Email" character varying(64) NOT NULL,
    "TelegramUsername" character varying(64) NOT NULL,
    "TimezoneOffset" integer NOT NULL,
    "PreferredCulture" text NOT NULL,
    "IsDisabled" boolean NOT NULL,
    "CreatedAtUtc" timestamp with time zone NOT NULL,
    "ModifiedAtUtc" timestamp with time zone,
    "BalancePro" numeric,
    "BalanceProfit" numeric,
    "BalanceClassic" numeric,
    "BalanceIncome" numeric,
    "BalanceReferral" numeric,
    "MarketingAccountLevel" integer,
    "MarketingReferralMoney" numeric,
    "ReferrerId" uuid,
    CONSTRAINT "PK_accounts_view" PRIMARY KEY ("Id")
);

CREATE TABLE balances (
    "Id" uuid NOT NULL,
    "ProBalance" numeric NOT NULL,
    "ProfitBalance" numeric NOT NULL,
    "ClassicBalance" numeric NOT NULL,
    "IncomeBalance" numeric NOT NULL,
    "ReferralBalance" numeric NOT NULL,
    "OwnerId" uuid NOT NULL,
    CONSTRAINT "PK_balances" PRIMARY KEY ("Id")
);

CREATE TABLE nodes (
    "Id" uuid NOT NULL,
    "ParentId" uuid,
    "ReferralMoneyInUsdByMarketingPlan" numeric NOT NULL,
    "Level" integer NOT NULL,
    CONSTRAINT "PK_nodes" PRIMARY KEY ("Id")
);

CREATE TABLE outbox_messages (
    "Id" uuid NOT NULL,
    "OccurredOnUtc" timestamp with time zone NOT NULL,
    "Type" text NOT NULL,
    "Content" jsonb NOT NULL,
    "ProcessedOnUtc" timestamp with time zone,
    "Error" text,
    CONSTRAINT "PK_outbox_messages" PRIMARY KEY ("Id")
);

CREATE TABLE payment_details (
    "Id" uuid NOT NULL,
    "Type" integer NOT NULL,
    "Details" character varying(512) NOT NULL,
    "Name" character varying(64),
    "Currency" integer NOT NULL,
    "AccountId" uuid NOT NULL,
    CONSTRAINT "PK_payment_details" PRIMARY KEY ("Id")
);

CREATE TABLE payment_requests_by_system_charges (
    "Id" uuid NOT NULL,
    "StartedAtUtc" timestamp with time zone NOT NULL,
    "FinishedAtUtc" timestamp with time zone,
    "BalanceName" text NOT NULL,
    "Percents" numeric NOT NULL,
    "CreatedBy" uuid NOT NULL,
    CONSTRAINT "PK_payment_requests_by_system_charges" PRIMARY KEY ("Id")
);

CREATE TABLE registration_codes (
    "Id" uuid NOT NULL,
    "Code" character varying(32) NOT NULL,
    "UserId" uuid,
    "StartDateAtUtc" timestamp with time zone NOT NULL,
    "EndDateAtUtc" timestamp with time zone,
    CONSTRAINT "PK_registration_codes" PRIMARY KEY ("Id")
);

CREATE TABLE reversed_node_views (
    "Id" uuid NOT NULL,
    "NodeId" uuid NOT NULL,
    "ParentNodeId" uuid,
    "LevelDifference" smallint NOT NULL,
    CONSTRAINT "PK_reversed_node_views" PRIMARY KEY ("Id")
);

CREATE TABLE transactions (
    "Id" uuid NOT NULL,
    "Type" integer NOT NULL,
    "AmountInUsd" numeric NOT NULL,
    "AccountId" uuid NOT NULL,
    "CreatedById" uuid,
    "CreatedAtUtc" timestamp with time zone NOT NULL,
    CONSTRAINT "PK_transactions" PRIMARY KEY ("Id")
);

CREATE TABLE withdraw_tickets (
    "Id" uuid NOT NULL,
    "WithdrawMethod" integer NOT NULL,
    "WithdrawFrom" integer NOT NULL,
    "WithdrawAmountInUsd" numeric NOT NULL,
    "WithdrawToDetails" character varying(256) NOT NULL,
    "WithdrawCurrency" integer NOT NULL,
    "CreatorId" uuid NOT NULL,
    "Status" integer NOT NULL,
    "Comments" text NOT NULL,
    "CreatedAtUtc" timestamp with time zone NOT NULL,
    "ModifiedAtUtc" timestamp with time zone,
    "InProgressByUserId" uuid,
    "FinishedByUserId" uuid,
    CONSTRAINT "PK_withdraw_tickets" PRIMARY KEY ("Id")
);

CREATE UNIQUE INDEX "IX_accounts_AccountId" ON accounts ("AccountId");

CREATE UNIQUE INDEX "IX_accounts_Email" ON accounts ("Email");

CREATE INDEX "IX_accounts_view_AccountId" ON accounts_view ("AccountId");

CREATE UNIQUE INDEX "IX_accounts_view_Email" ON accounts_view ("Email");

CREATE INDEX "IX_balances_OwnerId" ON balances ("OwnerId");

CREATE INDEX "IX_nodes_ParentId" ON nodes ("ParentId");

CREATE INDEX "IX_payment_details_AccountId" ON payment_details ("AccountId");

CREATE INDEX "IX_payment_requests_by_system_charges_FinishedAtUtc" ON payment_requests_by_system_charges ("FinishedAtUtc");

CREATE INDEX "IX_transactions_AccountId" ON transactions ("AccountId");

CREATE INDEX "IX_withdraw_tickets_CreatorId" ON withdraw_tickets ("CreatorId");

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20250202124619_Initial', '8.0.10');

COMMIT;

START TRANSACTION;

CREATE TABLE system_transactions (
    "Id" uuid NOT NULL,
    "Type" integer NOT NULL,
    "AmountInUsd" numeric NOT NULL,
    "CreatedById" uuid NOT NULL,
    "CreatedAtUtc" timestamp with time zone NOT NULL,
    "Description" character varying(128),
    CONSTRAINT "PK_system_transactions" PRIMARY KEY ("Id")
);

CREATE INDEX "IX_system_transactions_CreatedById" ON system_transactions ("CreatedById");

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20250218045526_AddSystemTransactions', '8.0.10');

COMMIT;

START TRANSACTION;

CREATE TABLE charity_requests (
    "Id" uuid NOT NULL,
    "Title" character varying(128) NOT NULL,
    "Description" character varying(2048) NOT NULL,
    "RequestedAmountInUsd" numeric NOT NULL,
    "CreatorId" uuid NOT NULL,
    "Status" integer NOT NULL,
    "Comments" text NOT NULL,
    "CreatedAtUtc" timestamp with time zone NOT NULL,
    "ModifiedAtUtc" timestamp with time zone,
    "InProgressByUserId" uuid,
    "FinishedByUserId" uuid,
    CONSTRAINT "PK_charity_requests" PRIMARY KEY ("Id")
);

CREATE INDEX "IX_charity_requests_CreatorId" ON charity_requests ("CreatorId");

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20250220091201_AddCharityRequests', '8.0.10');

COMMIT;

START TRANSACTION;

ALTER TABLE accounts_view ALTER COLUMN "TelegramUsername" DROP NOT NULL;

ALTER TABLE accounts_view ADD "WhatsAppPhoneNumber" character varying(15);

ALTER TABLE accounts ALTER COLUMN "TelegramUsername" DROP NOT NULL;

ALTER TABLE accounts ADD "WhatsAppPhoneNumber" character varying(15);

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20250306033303_AddWhatsAppFieldToAccount', '8.0.10');

COMMIT;

START TRANSACTION;

ALTER TABLE accounts_view ADD "AmountOfReferrals" integer;

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20250313094338_Add some additional marketing info to accounts', '8.0.10');

COMMIT;

START TRANSACTION;

CREATE TABLE payments (
    "Id" uuid NOT NULL,
    "PaymentId" text NOT NULL,
    "Status" integer NOT NULL,
    "PayAddress" text NOT NULL,
    "PriceAmount" numeric NOT NULL,
    "PriceCurrency" integer NOT NULL,
    "PayAmount" numeric NOT NULL,
    "PayCurrency" integer NOT NULL,
    "OrderType" integer NOT NULL,
    "CreatedAt" timestamp with time zone NOT NULL,
    "UpdatedAt" timestamp with time zone,
    "PurchaseId" text,
    "AmountReceived" numeric,
    "Network" text,
    "NetworkPrecision" text,
    "ExpirationEstimateDate" timestamp with time zone NOT NULL,
    "IsFinishedSuccessfully" boolean NOT NULL,
    "IsFinishedWithError" boolean NOT NULL,
    "ErrorMessage" text,
    "PayerId" uuid NOT NULL,
    CONSTRAINT "PK_payments" PRIMARY KEY ("Id")
);

CREATE INDEX "IX_payments_CreatedAt" ON payments ("CreatedAt");

CREATE INDEX "IX_payments_PayerId" ON payments ("PayerId");

CREATE UNIQUE INDEX "IX_payments_PaymentId" ON payments ("PaymentId");

CREATE INDEX "IX_payments_Status" ON payments ("Status");

INSERT INTO "__EFMigrationsHistory" ("MigrationId", "ProductVersion")
VALUES ('20250315043632_UpdatePaymentModel', '8.0.10');

COMMIT;

