import React, { useState, useCallback } from 'react';
import { StyleSheet, Text, View, ScrollView, Dimensions, SafeAreaView, TouchableOpacity, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PieChart } from 'react-native-chart-kit';
import { Theme } from '../theme';
import { Plus, Bell, ChevronRight, TrendingUp, Wallet } from 'lucide-react-native';
import { StorageService } from '../store/storage';
import { useFocusEffect } from '@react-navigation/native';
import Animated, {
    FadeInDown,
    FadeInRight,
    Layout,
    ZoomIn
} from 'react-native-reanimated';

const screenWidth = Dimensions.get('window').width;

const DashboardScreen = ({ navigation }) => {
    const [expenses, setExpenses] = useState([]);
    const [debts, setDebts] = useState([]);
    const [budget, setBudget] = useState(15000);
    const [refreshing, setRefreshing] = useState(false);

    const fetchData = async () => {
        const storedExpenses = await StorageService.getExpenses();
        const storedDebts = await StorageService.getDebts();
        const storedBudget = await StorageService.getBudget();

        setExpenses(storedExpenses);
        setDebts(storedDebts);
        setBudget(storedBudget);
    };

    useFocusEffect(
        useCallback(() => {
            fetchData();
        }, [])
    );

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchData();
        setRefreshing(false);
    };

    const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
    const totalDebts = debts.reduce((sum, item) => sum + item.amount, 0);
    const remaining = budget - totalSpent;
    const usedPercentage = Math.min((totalSpent / budget) * 100, 100).toFixed(1);

    const categories = ['Gıda', 'Ulaşım', 'Faturalar', 'Alışveriş', 'Eğlence', 'Diğer'];
    const chartData = categories.map(cat => {
        const amount = expenses
            .filter(e => e.category === cat)
            .reduce((sum, e) => sum + e.amount, 0);
        return {
            name: cat,
            population: amount || 0,
            color: Theme.colors.categories[cat.toLowerCase()] || Theme.colors.categories.others,
            legendFontColor: Theme.colors.textSecondary,
            legendFontSize: 12
        };
    }).filter(item => item.population > 0);

    const displayChartData = chartData.length > 0 ? chartData : [
        { name: 'Veri Yok', population: 1, color: '#E0E0E0', legendFontColor: Theme.colors.textSecondary, legendFontSize: 12 }
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
            >

                {/* Header */}
                <Animated.View entering={FadeInDown.delay(100).duration(600)} style={styles.header}>
                    <View>
                        <Text style={styles.welcomeText}>Merhaba! 👋</Text>
                        <Text style={styles.subtitleText}>Harcamalarını akıllıca takip et.</Text>
                    </View>
                    <TouchableOpacity style={styles.iconButton}>
                        <Bell size={24} color={Theme.colors.text} />
                    </TouchableOpacity>
                </Animated.View>

                {/* Total Spent Card */}
                <Animated.View entering={FadeInDown.delay(300).springify()}>
                    <LinearGradient
                        colors={Theme.colors.primaryGradient}
                        style={styles.totalCard}
                    >
                        <View style={styles.totalCardHeader}>
                            <Text style={styles.totalCardLabel}>Bu Ay Toplam Harcanan</Text>
                            <TouchableOpacity
                                style={styles.plusButton}
                                onPress={() => navigation.navigate('AddExpense')}
                            >
                                <Plus size={24} color={Theme.colors.primary} />
                            </TouchableOpacity>
                        </View>
                        <Text style={styles.totalAmount}>₺{totalSpent.toLocaleString('tr-TR')}</Text>
                        <View style={styles.budgetRow}>
                            <Text style={styles.budgetText}>Bütçe: ₺{budget.toLocaleString('tr-TR')}</Text>
                            <Text style={styles.budgetText}>Kalan: ₺{remaining.toLocaleString('tr-TR')}</Text>
                        </View>
                        <View style={styles.progressBarBg}>
                            <Animated.View
                                layout={Layout.springify()}
                                style={[styles.progressBarFill, { width: `${usedPercentage}%` }]}
                            />
                        </View>
                        <View style={styles.progressLabelRow}>
                            <Text style={styles.progressLabel}>%{usedPercentage} kullanıldı</Text>
                            <Text style={styles.progressLabel}>Harcama limiti: %100</Text>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* Debt and Summary Mini Cards */}
                <View style={styles.miniCardRow}>
                    <Animated.View entering={FadeInRight.delay(500).springify()} style={[styles.miniCard, { backgroundColor: '#FFEEF2' }]}>
                        <TrendingUp size={20} color={Theme.colors.error} />
                        <Text style={styles.miniCardLabel}>Toplam Borç</Text>
                        <Text style={[styles.miniCardValue, { color: Theme.colors.error }]}>₺{totalDebts.toLocaleString('tr-TR')}</Text>
                    </Animated.View>
                    <Animated.View entering={FadeInRight.delay(700).springify()} style={[styles.miniCard, { backgroundColor: '#EEF9FF' }]}>
                        <Wallet size={20} color={Theme.colors.primary} />
                        <Text style={styles.miniCardLabel}>Net Durum</Text>
                        <Text style={[styles.miniCardValue, { color: Theme.colors.primary }]}>₺{(budget - totalSpent - totalDebts).toLocaleString('tr-TR')}</Text>
                    </Animated.View>
                </View>

                {/* Analytics Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Harcama Dağılımı</Text>
                    <TouchableOpacity onPress={() => navigation.navigate('AddExpense')}>
                        <Text style={styles.seeAllText}>Ekle <ChevronRight size={14} color={Theme.colors.primary} /></Text>
                    </TouchableOpacity>
                </View>

                <Animated.View entering={ZoomIn.delay(900).duration(600)} style={styles.chartContainer}>
                    <PieChart
                        data={displayChartData}
                        width={screenWidth - Theme.spacing.lg * 3}
                        height={200}
                        chartConfig={{
                            color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                        }}
                        accessor={"population"}
                        backgroundColor={"transparent"}
                        paddingLeft={"0"}
                        center={[10, 0]}
                        absolute
                    />
                </Animated.View>

                {/* Recent Transactions List */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Son İşlemler</Text>
                </View>

                <Animated.View entering={FadeInDown.delay(1100)} style={styles.listContainer}>
                    {[...expenses, ...debts].sort((a, b) => b.id - a.id).slice(0, 5).map((item, index) => (
                        <View key={item.id} style={styles.listItem}>
                            <View style={styles.listInfo}>
                                <View style={[styles.listIcon, { backgroundColor: item.isDebt ? '#FFEEF2' : '#F0F0FF' }]}>
                                    <Text style={{ fontSize: 10 }}>{item.isDebt ? 'B' : 'H'}</Text>
                                </View>
                                <View>
                                    <Text style={styles.listTitle}>{item.title}</Text>
                                    <Text style={styles.listSubtitle}>{item.category}</Text>
                                </View>
                            </View>
                            <Text style={[styles.listAmount, { color: item.isDebt ? Theme.colors.error : Theme.colors.text }]}>
                                {item.isDebt ? '-' : ''}₺{item.amount.toLocaleString('tr-TR')}
                            </Text>
                        </View>
                    ))}
                    {expenses.length === 0 && debts.length === 0 && (
                        <Text style={styles.emptyText}>Henüz işlem bulunmuyor. Eklemek için + butonuna basın.</Text>
                    )}
                </Animated.View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.background,
    },
    scrollContent: {
        padding: Theme.spacing.lg,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Theme.spacing.xl,
        marginTop: Theme.spacing.md,
    },
    welcomeText: {
        fontSize: Theme.typography.h2.fontSize,
        fontWeight: 'bold',
        color: Theme.colors.text,
    },
    subtitleText: {
        fontSize: Theme.typography.body.fontSize,
        color: Theme.colors.textSecondary,
    },
    iconButton: {
        padding: Theme.spacing.sm,
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.roundness.md,
        ...Theme.shadows.light,
    },
    totalCard: {
        padding: Theme.spacing.lg,
        borderRadius: Theme.roundness.xl,
        marginBottom: Theme.spacing.lg,
        ...Theme.shadows.medium,
    },
    totalCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Theme.spacing.sm,
    },
    totalCardLabel: {
        color: Theme.colors.textOnPrimary,
        fontSize: Theme.typography.body.fontSize,
        opacity: 0.9,
    },
    plusButton: {
        backgroundColor: Theme.colors.textOnPrimary,
        borderRadius: Theme.roundness.md,
        padding: Theme.spacing.xs,
    },
    totalAmount: {
        color: Theme.colors.textOnPrimary,
        fontSize: 40,
        fontWeight: 'bold',
        marginBottom: Theme.spacing.md,
    },
    budgetRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: Theme.spacing.sm,
    },
    budgetText: {
        color: Theme.colors.textOnPrimary,
        fontSize: Theme.typography.caption.fontSize,
        opacity: 0.8,
    },
    progressBarBg: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        borderRadius: 4,
        marginBottom: Theme.spacing.xs,
    },
    progressBarFill: {
        height: 8,
        backgroundColor: Theme.colors.textOnPrimary,
        borderRadius: 4,
    },
    progressLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    progressLabel: {
        color: Theme.colors.textOnPrimary,
        fontSize: 10,
        opacity: 0.7,
    },
    miniCardRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: Theme.spacing.xl,
    },
    miniCard: {
        flex: 1,
        padding: Theme.spacing.md,
        borderRadius: Theme.roundness.lg,
        ...Theme.shadows.light,
    },
    miniCardLabel: {
        fontSize: 12,
        color: Theme.colors.textSecondary,
        marginTop: 4,
    },
    miniCardValue: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 2,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Theme.spacing.md,
    },
    sectionTitle: {
        fontSize: Theme.typography.h3.fontSize,
        fontWeight: 'bold',
        color: Theme.colors.text,
    },
    seeAllText: {
        fontSize: Theme.typography.caption.fontSize,
        color: Theme.colors.primary,
        fontWeight: '600',
    },
    chartContainer: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.roundness.lg,
        padding: Theme.spacing.md,
        marginBottom: Theme.spacing.lg,
        alignItems: 'center',
        ...Theme.shadows.light,
    },
    listContainer: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.roundness.lg,
        padding: Theme.spacing.md,
        marginBottom: Theme.spacing.xl,
        ...Theme.shadows.light,
    },
    listItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: Theme.spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: Theme.colors.border,
    },
    listInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    listIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    listTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: Theme.colors.text,
    },
    listSubtitle: {
        fontSize: 12,
        color: Theme.colors.textSecondary,
    },
    listAmount: {
        fontSize: 14,
        fontWeight: 'bold',
    },
    emptyText: {
        textAlign: 'center',
        color: Theme.colors.textSecondary,
        fontSize: 12,
        padding: Theme.spacing.md,
    },
});

export default DashboardScreen;
