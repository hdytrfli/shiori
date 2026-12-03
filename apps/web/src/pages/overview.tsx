import { useQuery } from "@tanstack/react-query"
import * as React from "react"
import { Link } from "react-router-dom"

import { ProgressBarCard, CategoryBarCard } from "@/components/charts/dashboard-cards"
import { MediaChartCard } from "@/components/charts/media-chart-card"
import { Button } from "@/components/controls/button"
import { Rating } from "@/components/controls/rating"
import { Skeleton } from "@/components/display/skeleton"
import { TextLink } from "@/components/foundations/text-link"
import { ContentLayout } from "@/components/layout/content-layout"
import { PageLayout } from "@/components/layout/page-layout"
import { ErrorState } from "@/components/surfaces/error-state"
import { Section } from "@/components/surfaces/section"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from "@/components/tables/table"
import { StatusBadge } from "@/features/books/status-badge"
import { api } from "@/lib/api"

export function OverviewPage() {
  const stats = useQuery({ queryKey: ["book-stats"], queryFn: api.books.stats })
  const trend = useQuery({
    queryKey: ["book-trend"],
    queryFn: () => {
      return api.books.trend(14)
    },
  })
  const recent = useQuery({
    queryKey: ["books", "recent"],
    queryFn: () => {
      return api.books.page({
        keyword: "",
        status: [],
        sort: "updatedAt",
        direction: "desc",
        page: 1,
        size: 5,
      })
    },
  })

  const total = stats.data?.total ?? 0
  const available = stats.data?.available ?? 0
  const borrowed = stats.data?.borrowed ?? 0
  const lost = stats.data?.lost ?? 0
  const archived = stats.data?.archived ?? 0
  const chartData = (trend.data ?? []).map((point) => {
    return {
      date: point.date,
      Created: point.created,
      Updated: point.updated,
    }
  })
  const createdTotal = (trend.data ?? []).reduce((sum, point) => {
    return sum + point.created
  }, 0)
  const updatedTotal = (trend.data ?? []).reduce((sum, point) => {
    return sum + point.updated
  }, 0)

  return (
    <PageLayout
      eyebrow="Overview"
      title="Library at a glance."
      description="A quick read on the catalog, recent changes, and collection health, with the numbers you need to start the day.">
      {(stats.isError || trend.isError || recent.isError) && (
        <ErrorState
          description="The overview could not be loaded."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                void stats.refetch()
                void trend.refetch()
                void recent.refetch()
              }}>
              Retry
            </Button>
          }
        />
      )}

      <ContentLayout divided={false}>
        <Section
          splitLayout={false}
          title="Collection health"
          description="Availability, borrowing, and collection status at a glance.">
          {stats.isLoading && <Skeleton className="h-32" />}

          {stats.data && (
            <div className="grid gap-4 lg:grid-cols-3">
              <ProgressBarCard
                variant="plain"
                title="Catalog health"
                value={String(total)}
                valueDescription="books in the catalog"
                ctaDescription="Every record is editable from the catalog."
                ctaText="Open books."
                data={[
                  {
                    title: "Available",
                    percentage: total ? (available / total) * 100 : 0,
                    current: available,
                    allowed: total,
                  },
                  {
                    title: "Borrowed",
                    percentage: total ? (borrowed / total) * 100 : 0,
                    current: borrowed,
                    allowed: total,
                  },
                  {
                    title: "Lost",
                    percentage: total ? (lost / total) * 100 : 0,
                    current: lost,
                    allowed: total,
                  },
                ]}
              />
              <ProgressBarCard
                variant="plain"
                title="Collection status"
                value={String(available)}
                valueDescription="currently available"
                ctaDescription="Use filters to find records quickly."
                ctaText="Search catalog."
                data={[
                  {
                    title: "Available",
                    percentage: total ? (available / total) * 100 : 0,
                    current: available,
                    allowed: total,
                  },
                  {
                    title: "Borrowed",
                    percentage: total ? (borrowed / total) * 100 : 0,
                    current: borrowed,
                    allowed: total,
                  },
                  {
                    title: "Archived",
                    percentage: total ? (archived / total) * 100 : 0,
                    current: archived,
                    allowed: total,
                  },
                ]}
              />
              <CategoryBarCard
                variant="plain"
                title="Status split"
                value={String(total)}
                valueDescription="records"
                subtitle="Where the collection stands"
                ctaDescription="Status labels use semantic tokens."
                ctaText="Review catalog."
                data={[
                  {
                    title: "Available",
                    percentage: total ? (available / total) * 100 : 0,
                    value: String(available),
                    color: "emerald",
                  },
                  {
                    title: "Borrowed",
                    percentage: total ? (borrowed / total) * 100 : 0,
                    value: String(borrowed),
                    color: "blue",
                  },
                  {
                    title: "Lost",
                    percentage: total ? (lost / total) * 100 : 0,
                    value: String(lost),
                    color: "red",
                  },
                  {
                    title: "Archived",
                    percentage: total ? (archived / total) * 100 : 0,
                    value: String(archived),
                    color: "lightGray",
                  },
                ]}
              />
            </div>
          )}
        </Section>

        <Section
          title="Catalog activity"
          description="Books created and updated across the last 14 days."
          splitLayout={false}
          actions={
            <TextLink asChild>
              <Link to="/books">View all</Link>
            </TextLink>
          }>
          {trend.isLoading && <Skeleton className="h-56" />}
          {trend.data && (
            <div className="grid gap-4 lg:grid-cols-2">
              <MediaChartCard
                title="Created"
                value={String(createdTotal)}
                footer={<span>Last 14 days</span>}
                data={chartData}
                categories={["Created"]}
                colors={["emerald"]}
              />
              <MediaChartCard
                title="Updated"
                value={String(updatedTotal)}
                footer={<span>Last 14 days</span>}
                data={chartData}
                categories={["Updated"]}
                colors={["blue"]}
              />
            </div>
          )}
        </Section>

        <Section
          title="Recently updated"
          description="The five most recently changed records, ready to open in the catalog."
          splitLayout={false}
          actions={
            <TextLink asChild>
              <Link to="/books">View all</Link>
            </TextLink>
          }>
          {recent.isLoading && <Skeleton className="h-48" />}
          {recent.data && (
            <Table>
              <TableHead>
                <TableRow className="border-b border-line">
                  <TableHeaderCell>Title</TableHeaderCell>
                  <TableHeaderCell>Author</TableHeaderCell>
                  <TableHeaderCell>Status</TableHeaderCell>
                  <TableHeaderCell>Rating</TableHeaderCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {recent.data.items.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell className="font-medium text-ink">{book.title}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>
                      <StatusBadge status={book.status} type="dot" />
                    </TableCell>
                    <TableCell>
                      <Rating value={book.rating} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Section>
      </ContentLayout>
    </PageLayout>
  )
}
