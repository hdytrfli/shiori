import { ArrowLeft, Bolt, Link2, Users } from "lucide-react"
import * as React from "react"

import { Button } from "@/components/controls/button"
import { Avatar, AvatarBadge, AvatarGroup } from "@/components/foundations/avatar"
import { Heading } from "@/components/foundations/heading"
import { IconTile } from "@/components/foundations/icon-tile"
import { Text } from "@/components/foundations/text"
import { TextLink } from "@/components/foundations/text-link"
import { ContentLayout } from "@/components/layout/content-layout"
import { Section } from "@/components/surfaces/section"
import { CatalogGroup, CatalogItem } from "@/pages/components/catalog"

export function FoundationsPage() {
  return (
    <ContentLayout>
      <Section
        title="Typography"
        description="Use the Text component with one of these sizes instead of adding custom text classes. Sizes stay consistent across tables, menus, and cards.">
        <CatalogGroup>
          <CatalogItem name="XS · 12px" excerpt="Hints, pagination counts, and footer metadata.">
            <Text size="xs">The quick brown fox jumps over the lazy dog.</Text>
          </CatalogItem>
          <CatalogItem name="SM · 13px" excerpt="Table cells, menu items, and compact body copy.">
            <Text size="sm">The quick brown fox jumps over the lazy dog.</Text>
          </CatalogItem>
          <CatalogItem name="MD · 14px" excerpt="Default paragraphs and control text.">
            <Text size="md">The quick brown fox jumps over the lazy dog.</Text>
          </CatalogItem>
          <CatalogItem name="LG · 16px" excerpt="Card titles and section headings.">
            <Text size="lg" weight="semibold">
              The quick brown fox jumps over the lazy dog.
            </Text>
          </CatalogItem>
          <CatalogItem name="XL · 20px" excerpt="Large values and short feature statements.">
            <Text size="xl" weight="semibold">
              The quick brown fox jumps over the lazy dog.
            </Text>
          </CatalogItem>
          <CatalogItem name="2XL · 24px" excerpt="Page titles and primary headings.">
            <Text size="2xl" weight="semibold">
              The quick brown fox jumps over the lazy dog.
            </Text>
          </CatalogItem>
          <CatalogItem name="Link" excerpt="Medium weight with a trailing arrow, no underline.">
            <Text size="sm">
              Read the <TextLink href="#">style guide</TextLink> before making changes.
            </Text>
          </CatalogItem>
          <CatalogItem
            name="Inline code"
            excerpt="Short values sit in a muted chip. Multiline blocks use a card instead.">
            <Text size="sm">
              Run{" "}
              <code className="rounded-md bg-surface-muted px-1 py-0.5 font-mono text-xs text-ink">
                pnpm dev
              </code>{" "}
              to start the workspace.
            </Text>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Avatars"
        description="Avatars stand in for people or accounts. Groups overlap avatars and condense extras into a count.">
        <CatalogGroup>
          <CatalogItem
            name="Avatar"
            excerpt="Uses a photo when available, otherwise falls back to initials.">
            <div className="flex items-center gap-3">
              <Avatar name="Ada Lovelace" />
              <Avatar name="Ada Lovelace" />
            </div>
          </CatalogItem>
          <CatalogItem name="Avatar with badge" excerpt="Adds a presence indicator to any avatar.">
            <div className="flex items-center gap-4">
              <AvatarBadge status="online">
                <Avatar name="Ada Lovelace" />
              </AvatarBadge>
              <AvatarBadge status="away">
                <Avatar name="Grace Hopper" />
              </AvatarBadge>
              <AvatarBadge status="busy">
                <Avatar name="Katherine Johnson" />
              </AvatarBadge>
              <AvatarBadge status="offline">
                <Avatar name="Margaret Hamilton" />
              </AvatarBadge>
            </div>
          </CatalogItem>
          <CatalogItem
            name="Avatar group"
            excerpt="Overlapping avatars with a surface ring between each.">
            <AvatarGroup max={4}>
              <Avatar name="Ada Lovelace" />
              <Avatar name="Grace Hopper" />
              <Avatar name="Katherine Johnson" />
              <Avatar name="Margaret Hamilton" />
            </AvatarGroup>
          </CatalogItem>
          <CatalogItem
            name="Avatar with count"
            excerpt="Extra avatars collapse to a count beside the group.">
            <AvatarGroup max={3}>
              <Avatar name="Ada Lovelace" />
              <Avatar name="Grace Hopper" />
              <Avatar name="Katherine Johnson" />
              <Avatar name="Margaret Hamilton" />
              <Avatar name="Radia Perlman" />
            </AvatarGroup>
          </CatalogItem>
          <CatalogItem
            name="Icon tile"
            excerpt="Gives a single icon the same round footprint as an avatar.">
            <div className="flex items-center gap-3">
              <IconTile icon={Link2} />
              <IconTile icon={Users} />
              <IconTile icon={Bolt} />
            </div>
          </CatalogItem>
        </CatalogGroup>
      </Section>

      <Section
        title="Headings"
        description="One component for page, section, and sub headings, with an optional label, excerpt, and actions.">
        <CatalogGroup>
          <CatalogItem name="Page heading" excerpt="Used by pages and the docs reader.">
            <Heading
              size="page"
              label="Workspace"
              title="The dashboard."
              excerpt="Everything your team needs, in one place."
            />
          </CatalogItem>
          <CatalogItem
            name="Page heading with action"
            excerpt="Actions sit on the right and align to the bottom of the heading group.">
            <Heading
              size="page"
              label="Project"
              title="Project Atlas"
              excerpt="A cross-functional initiative covering discovery, delivery, and launch across the next two quarters of the year."
              actions={
                <Button variant="ghost">
                  <ArrowLeft />
                  Back to projects
                </Button>
              }
            />
          </CatalogItem>
          <CatalogItem name="Section heading" excerpt="Groups content inside a page.">
            <Heading
              size="section"
              label="Workspace"
              title="Recently added"
              excerpt="Items added in the last 30 days."
            />
          </CatalogItem>
          <CatalogItem name="Sub heading" excerpt="A smaller heading for dense sections.">
            <Heading
              size="sub"
              title="Filters"
              excerpt="Narrow the table without leaving the page."
            />
          </CatalogItem>
        </CatalogGroup>
      </Section>
    </ContentLayout>
  )
}
