"""Initial Spotlight schema

Revision ID: 20241124_0001
Revises:
Create Date: 2025-11-24
"""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql


revision = "20241124_0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "user",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("email", sa.String(length=255), nullable=False),
        sa.Column("hashed_password", sa.String(length=255), nullable=False),
        sa.Column("full_name", sa.String(length=255)),
        sa.Column("is_active", sa.Boolean(), server_default=sa.true()),
        sa.Column("is_superuser", sa.Boolean(), server_default=sa.false()),
        sa.Column("last_login", sa.DateTime(timezone=True)),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(op.f("ix_user_id"), "user", ["id"], unique=False)
    op.create_index(op.f("ix_user_email"), "user", ["email"], unique=True)

    op.create_table(
        "topic",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("slug", sa.String(length=255), nullable=False),
        sa.Column("summary", sa.Text(), nullable=False),
        sa.Column("region", sa.String(length=120), nullable=False),
        sa.Column("tags", postgresql.ARRAY(sa.String()), server_default=sa.text("'{}'::text[]")),
        sa.Column("primary_article_id", sa.Integer(), nullable=True),
        sa.Column("last_updated", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("status", sa.Enum("draft", "published", name="topicstatus"), nullable=False),
        sa.Column("key_facts", postgresql.ARRAY(sa.Text()), server_default=sa.text("'{}'::text[]")),
        sa.PrimaryKeyConstraint("id"),
        sa.UniqueConstraint("slug"),
    )
    op.create_index(op.f("ix_topic_id"), "topic", ["id"], unique=False)

    op.create_table(
        "article",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("title", sa.String(length=255), nullable=False),
        sa.Column("source", sa.String(length=255), nullable=False),
        sa.Column("url", sa.String(length=512), nullable=False),
        sa.Column("summary", sa.Text(), nullable=False),
        sa.Column("publication_date", sa.DateTime(timezone=True)),
        sa.Column("full_text", sa.Text()),
        sa.Column("paywalled", sa.Boolean(), server_default=sa.false()),
        sa.Column("topic_id", sa.Integer(), sa.ForeignKey("topic.id")),
        sa.PrimaryKeyConstraint("id"),
    )

    op.create_table(
        "subscription",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("user_id", sa.Integer(), sa.ForeignKey("user.id")),
        sa.Column("stripe_customer_id", sa.String(length=255), nullable=False),
        sa.Column("stripe_subscription_id", sa.String(length=255), nullable=False),
        sa.Column("status", sa.String(length=50), nullable=False),
        sa.Column("current_period_end", sa.DateTime(timezone=True)),
        sa.Column("cancel_at_period_end", sa.Boolean(), server_default=sa.false()),
        sa.PrimaryKeyConstraint("id"),
    )

    op.create_table(
        "ad",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("organization", sa.String(length=255)),
        sa.Column("copy", sa.Text()),
        sa.Column("cta_label", sa.String(length=120)),
        sa.Column("cta_url", sa.String(length=512)),
        sa.Column("active", sa.Boolean(), server_default=sa.true()),
        sa.PrimaryKeyConstraint("id"),
    )

    op.create_table(
        "socialpost",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("topic_id", sa.Integer(), sa.ForeignKey("topic.id")),
        sa.Column("platform", sa.String(length=50)),
        sa.Column("post_id", sa.String(length=255)),
        sa.Column("url", sa.String(length=512)),
        sa.Column("author_handle", sa.String(length=255)),
        sa.Column("timestamp", sa.DateTime(timezone=True)),
        sa.Column("embed_html", sa.Text()),
        sa.Column("media_urls", postgresql.JSONB(), server_default=sa.text("'[]'::jsonb")),
        sa.Column("reliability_score", sa.Float(), server_default="0"),
        sa.Column("tags", postgresql.JSONB(), server_default=sa.text("'[]'::jsonb")),
        sa.PrimaryKeyConstraint("id"),
    )

    op.create_table(
        "curation",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("topic_id", sa.Integer(), sa.ForeignKey("topic.id")),
        sa.Column("article_id", sa.Integer(), sa.ForeignKey("article.id")),
        sa.Column("curator_id", sa.Integer(), sa.ForeignKey("user.id")),
        sa.Column("notes", sa.Text()),
        sa.Column("published_at", sa.DateTime(timezone=True)),
        sa.PrimaryKeyConstraint("id"),
    )

    op.create_table(
        "curation_social_post",
        sa.Column("curation_id", sa.Integer(), sa.ForeignKey("curation.id"), primary_key=True),
        sa.Column("social_post_id", sa.Integer(), sa.ForeignKey("socialpost.id"), primary_key=True),
    )

    op.create_table(
        "reliabilitylog",
        sa.Column("id", sa.Integer(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("updated_at", sa.DateTime(timezone=True), server_default=sa.func.now()),
        sa.Column("social_post_id", sa.Integer(), sa.ForeignKey("socialpost.id")),
        sa.Column("score", sa.Float()),
        sa.Column("factors", postgresql.JSONB()),
        sa.Column("notes", sa.String(length=512)),
        sa.PrimaryKeyConstraint("id"),
    )


def downgrade() -> None:
    op.drop_table("reliabilitylog")
    op.drop_table("curation_social_post")
    op.drop_table("curation")
    op.drop_table("socialpost")
    op.drop_table("ad")
    op.drop_table("subscription")
    op.drop_table("article")
    op.drop_table("topic")
    op.drop_index(op.f("ix_user_email"), table_name="user")
    op.drop_index(op.f("ix_user_id"), table_name="user")
    op.drop_table("user")

