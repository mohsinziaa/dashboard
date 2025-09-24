import { Box, Skeleton, SkeletonText, useColorModeValue, keyframes } from '@chakra-ui/react';

// Fade in animation
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const fadeInAnimation = `${fadeIn} 0.5s ease-in-out`;

// Mini Statistics Skeleton
export const MiniStatisticsSkeleton = () => {
  const skeletonBg = useColorModeValue('gray.200', 'gray.700');
  const cardBg = useColorModeValue('white', 'gray.800');
  
  return (
    <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" animation={fadeInAnimation}>
      <Skeleton height="20px" width="60%" mb="10px" />
      <Skeleton height="32px" width="40%" mb="10px" />
      <Skeleton height="16px" width="30%" />
    </Box>
  );
};

// Chart Skeleton
export const ChartSkeleton = () => {
  const cardBg = useColorModeValue('white', 'gray.800');
  
  return (
    <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" animation={fadeInAnimation}>
      <Skeleton height="20px" width="40%" mb="20px" />
      <Skeleton height="200px" width="100%" borderRadius="10px" />
    </Box>
  );
};

// Table Skeleton
export const TableSkeleton = () => {
  const cardBg = useColorModeValue('white', 'gray.800');
  
  return (
    <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" animation={fadeInAnimation}>
      <Skeleton height="24px" width="30%" mb="20px" />
      <Box>
        {[...Array(5)].map((_, i) => (
          <Box key={i} mb="15px">
            <Skeleton height="16px" width="100%" mb="8px" />
            <Skeleton height="16px" width="80%" mb="8px" />
            <Skeleton height="16px" width="60%" />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

// Daily Traffic Skeleton
export const DailyTrafficSkeleton = () => {
  const cardBg = useColorModeValue('white', 'gray.800');
  
  return (
    <Box p="15px" bg={cardBg} borderRadius="15px" boxShadow="sm" animation={fadeInAnimation}>
      <Box display="flex" justifyContent="space-between" alignItems="start" mb="20px">
        <Box flex="1">
          <Skeleton height="16px" width="40%" mb="10px" />
          <Box display="flex" alignItems="end">
            <Skeleton height="32px" width="60px" mr="8px" />
            <Skeleton height="16px" width="50px" />
          </Box>
        </Box>
        <Box display="flex" alignItems="center">
          <Skeleton height="16px" width="40px" />
        </Box>
      </Box>
      <Skeleton height="180px" width="100%" borderRadius="10px" />
    </Box>
  );
};

// Pie Chart Skeleton
export const PieChartSkeleton = () => {
  const cardBg = useColorModeValue('white', 'gray.800');
  const legendBg = useColorModeValue('gray.50', 'gray.700');
  
  return (
    <Box p="15px" bg={cardBg} borderRadius="15px" boxShadow="sm" animation={fadeInAnimation}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb="20px">
        <Skeleton height="20px" width="50%" />
        <Skeleton height="32px" width="80px" />
      </Box>
      <Box display="flex" alignItems="center" justifyContent="center" mb="20px">
        <Skeleton height="150px" width="150px" borderRadius="50%" />
      </Box>
      <Box display="flex" justifyContent="space-between" p="15px" bg={legendBg} borderRadius="10px">
        <Box>
          <Skeleton height="16px" width="60px" mb="5px" />
          <Skeleton height="20px" width="40px" />
        </Box>
        <Box>
          <Skeleton height="16px" width="50px" mb="5px" />
          <Skeleton height="20px" width="30px" />
        </Box>
      </Box>
    </Box>
  );
};

// Tasks Skeleton
export const TasksSkeleton = () => {
  const cardBg = useColorModeValue('white', 'gray.800');
  
  return (
    <Box p="20px" bg={cardBg} borderRadius="15px" boxShadow="sm" animation={fadeInAnimation}>
      <Skeleton height="24px" width="30%" mb="20px" />
      <Box>
        {[...Array(4)].map((_, i) => (
          <Box key={i} display="flex" alignItems="center" mb="15px">
            <Skeleton height="20px" width="20px" mr="15px" />
            <Skeleton height="16px" width="70%" />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

// Main Dashboard Skeleton
export const DashboardSkeleton = () => {
  return (
    <Box pt={{ base: '130px', md: '80px', xl: '80px' }}>
      {/* Mini Statistics Row */}
      <Box display="grid" gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)', '2xl': 'repeat(6, 1fr)' }} gap="20px" mb="20px">
        {[...Array(6)].map((_, i) => (
          <MiniStatisticsSkeleton key={i} />
        ))}
      </Box>

      {/* Charts Row */}
      <Box display="grid" gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(2, 1fr)' }} gap="20px" mb="20px">
        <ChartSkeleton />
        <ChartSkeleton />
      </Box>

      {/* Table and Charts Row */}
      <Box display="grid" gridTemplateColumns={{ base: '1fr', md: '1fr', xl: 'repeat(2, 1fr)' }} gap="20px" mb="20px">
        <TableSkeleton />
        <Box display="grid" gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(2, 1fr)' }} gap="20px">
          <DailyTrafficSkeleton />
          <PieChartSkeleton />
        </Box>
      </Box>

      {/* Final Row */}
      <Box display="grid" gridTemplateColumns={{ base: '1fr', md: '1fr', xl: 'repeat(2, 1fr)' }} gap="20px" mb="20px">
        <TableSkeleton />
        <Box display="grid" gridTemplateColumns={{ base: '1fr', md: 'repeat(2, 1fr)', xl: 'repeat(2, 1fr)' }} gap="20px">
          <TasksSkeleton />
          <Box />
        </Box>
      </Box>
    </Box>
  );
};
