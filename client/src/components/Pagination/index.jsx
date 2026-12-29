import React from 'react';
import { Button, HStack, Text } from '@chakra-ui/react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

const Pagination = ({ page = 1, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, page - 2);
  const end = Math.min(totalPages, page + 2);
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }

  return (
    <HStack justify="center" spacing="8px" mt="32px" flexWrap="wrap">
      <Button
        size="sm"
        variant="glass"
        leftIcon={<LuChevronLeft />}
        isDisabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous page"
      >
        Previous
      </Button>

      {start > 1 && (
        <>
          <Button size="sm" variant="glass" onClick={() => onPageChange(1)}>
            1
          </Button>
          {start > 2 && <Text color="#64748B">...</Text>}
        </>
      )}

      {pages.map((p) => (
        <Button
          key={p}
          size="sm"
          variant={p === page ? 'primaryBlue' : 'glass'}
          onClick={() => onPageChange(p)}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </Button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && <Text color="#64748B">...</Text>}
          <Button size="sm" variant="glass" onClick={() => onPageChange(totalPages)}>
            {totalPages}
          </Button>
        </>
      )}

      <Button
        size="sm"
        variant="glass"
        rightIcon={<LuChevronRight />}
        isDisabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next page"
      >
        Next
      </Button>
    </HStack>
  );
};

export default Pagination;
