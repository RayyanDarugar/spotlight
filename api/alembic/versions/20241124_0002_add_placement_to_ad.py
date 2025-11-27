"""Add placement to ad

Revision ID: 20241124_0002
Revises: 20241124_0001
Create Date: 2025-11-24
"""

from alembic import op
import sqlalchemy as sa


revision = "20241124_0002"
down_revision = "20241124_0001"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("ad", sa.Column("placement", sa.String(length=50), server_default="bottom"))


def downgrade() -> None:
    op.drop_column("ad", "placement")

