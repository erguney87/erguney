import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    SafeAreaView,
    ScrollView,
    Alert,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { Theme } from '../theme';
import { Camera, X, ArrowLeft, Save, AlertCircle } from 'lucide-react-native';
import { StorageService } from '../store/storage';
import * as Haptics from 'expo-haptics';
import Animated, {
    FadeInDown,
    Layout,
    useAnimatedStyle,
    useSharedValue,
    withSpring
} from 'react-native-reanimated';

const AddExpenseScreen = ({ navigation }) => {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('Gıda');
    const [isDebt, setIsDebt] = useState(false);

    const scale = useSharedValue(1);

    const categories = ['Gıda', 'Ulaşım', 'Faturalar', 'Alışveriş', 'Eğlence', 'Diğer'];

    const handleSave = async () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

        if (!title || !amount) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            Alert.alert('Hata', 'Lütfen tüm alanları doldurun.');
            return;
        }

        const item = {
            id: Date.now().toString(),
            title,
            amount: parseFloat(amount),
            category,
            date: new Date().toISOString(),
            isDebt
        };

        let success = false;
        if (isDebt) {
            success = await StorageService.saveDebt(item);
        } else {
            success = await StorageService.saveExpense(item);
        }

        if (success) {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert('Başarılı', (isDebt ? 'Borç' : 'Harcama') + ' kaydedildi!');
            navigation.goBack();
        } else {
            Alert.alert('Hata', 'Kaydederken bir sorun oluştu.');
        }
    };

    const handleScanDemo = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        Alert.alert(
            'Yapay Zeka Taraması (Demo)',
            'Şu an demo modundasınız. Gerçek sürümde bu özellik faturadaki tutarı, tarihi ve kategoriyi otomatik olarak dolduracaktır.',
            [
                {
                    text: 'Anladım', onPress: () => {
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                        setTitle('Pazar Alışverişi (Demo)');
                        setAmount('850.50');
                        setCategory('Gıda');
                    }
                }
            ]
        );
    };

    const animatedButtonStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }]
    }));

    const onPressIn = () => {
        scale.value = withSpring(0.95);
    };

    const onPressOut = () => {
        scale.value = withSpring(1);
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {/* Header */}
                    <Animated.View entering={FadeInDown.duration(400)} style={styles.header}>
                        <TouchableOpacity
                            onPress={() => {
                                Haptics.selectionAsync();
                                navigation.goBack();
                            }}
                            style={styles.backButton}
                        >
                            <ArrowLeft size={24} color={Theme.colors.text} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>{isDebt ? 'Borç Ekle' : 'Harcama Ekle'}</Text>
                        <View style={{ width: 40 }} />
                    </Animated.View>

                    {/* Type Toggle */}
                    <Animated.View entering={FadeInDown.delay(100)} style={styles.toggleContainer}>
                        <TouchableOpacity
                            style={[styles.toggleBtn, !isDebt && styles.toggleBtnActive]}
                            onPress={() => {
                                Haptics.selectionAsync();
                                setIsDebt(false);
                            }}
                        >
                            <Text style={[styles.toggleText, !isDebt && styles.toggleTextActive]}>Harcama</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.toggleBtn, isDebt && styles.toggleBtnActive]}
                            onPress={() => {
                                Haptics.selectionAsync();
                                setIsDebt(true);
                            }}
                        >
                            <Text style={[styles.toggleText, isDebt && styles.toggleTextActive]}>Borç</Text>
                        </TouchableOpacity>
                    </Animated.View>

                    {/* Scan Receipt Demo Area */}
                    <Animated.View entering={FadeInDown.delay(200)}>
                        <TouchableOpacity
                            style={styles.scanArea}
                            onPress={handleScanDemo}
                            activeOpacity={0.7}
                        >
                            <View style={styles.scanContent}>
                                <Camera size={40} color={Theme.colors.primary} />
                                <Text style={styles.scanText}>Faturayı Tara (AI Demo)</Text>
                                <Text style={styles.scanSubtext}>Otomatik veri girişi için kamerayı kullanın</Text>
                            </View>
                        </TouchableOpacity>
                    </Animated.View>

                    {/* Form */}
                    <Animated.View entering={FadeInDown.delay(300)} style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Başlık *</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Örn: Kira, Market..."
                                value={title}
                                onChangeText={setTitle}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Tutar (₺) *</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="0.00"
                                keyboardType="decimal-pad"
                                value={amount}
                                onChangeText={setAmount}
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Kategori</Text>
                            <View style={styles.categoryContainer}>
                                {categories.map((cat) => (
                                    <TouchableOpacity
                                        key={cat}
                                        style={[styles.categoryBadge, category === cat && styles.categoryBadgeActive]}
                                        onPress={() => {
                                            Haptics.selectionAsync();
                                            setCategory(cat);
                                        }}
                                    >
                                        <Text style={[styles.categoryText, category === cat && styles.categoryTextActive]}>{cat}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    </Animated.View>

                    {/* Info Box */}
                    <Animated.View entering={FadeInDown.delay(400)} style={styles.infoBox}>
                        <AlertCircle size={20} color={Theme.colors.textSecondary} />
                        <Text style={styles.infoText}>Verileriniz cihazınızda güvenle saklanır.</Text>
                    </Animated.View>

                    {/* Save Button */}
                    <Animated.View entering={FadeInDown.delay(500)} style={{ marginBottom: 40 }}>
                        <TouchableOpacity
                            activeOpacity={1}
                            onPressIn={onPressIn}
                            onPressOut={onPressOut}
                            onPress={handleSave}
                        >
                            <Animated.View style={[styles.saveButton, animatedButtonStyle]}>
                                <Save size={24} color={Theme.colors.textOnPrimary} />
                                <Text style={styles.saveButtonText}>Kaydet</Text>
                            </Animated.View>
                        </TouchableOpacity>
                    </Animated.View>

                </ScrollView>
            </KeyboardAvoidingView>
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
    },
    backButton: {
        padding: Theme.spacing.sm,
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.roundness.md,
        ...Theme.shadows.light,
    },
    headerTitle: {
        fontSize: Theme.typography.h3.fontSize,
        fontWeight: 'bold',
        color: Theme.colors.text,
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#EBEBEB',
        borderRadius: Theme.roundness.md,
        padding: 4,
        marginBottom: Theme.spacing.lg,
    },
    toggleBtn: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: Theme.roundness.md - 2,
    },
    toggleBtnActive: {
        backgroundColor: Theme.colors.card,
        ...Theme.shadows.light,
    },
    toggleText: {
        fontSize: 14,
        fontWeight: '600',
        color: Theme.colors.textSecondary,
    },
    toggleTextActive: {
        color: Theme.colors.primary,
    },
    scanArea: {
        borderWidth: 2,
        borderColor: Theme.colors.primary,
        borderStyle: 'dashed',
        borderRadius: Theme.roundness.lg,
        padding: Theme.spacing.xl,
        marginBottom: Theme.spacing.xl,
        backgroundColor: '#F0F0FF',
    },
    scanContent: {
        alignItems: 'center',
    },
    scanText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Theme.colors.primary,
        marginTop: Theme.spacing.sm,
    },
    scanSubtext: {
        fontSize: 12,
        color: Theme.colors.textSecondary,
        marginTop: 4,
    },
    form: {
        marginBottom: Theme.spacing.lg,
    },
    inputGroup: {
        marginBottom: Theme.spacing.md,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: Theme.colors.text,
        marginBottom: Theme.spacing.sm,
    },
    input: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.roundness.md,
        padding: Theme.spacing.md,
        fontSize: 16,
        borderWidth: 1,
        borderColor: Theme.colors.border,
        color: Theme.colors.text,
    },
    categoryContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    categoryBadge: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: Theme.roundness.full,
        backgroundColor: Theme.colors.card,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    categoryBadgeActive: {
        backgroundColor: Theme.colors.primary,
        borderColor: Theme.colors.primary,
    },
    categoryText: {
        fontSize: 12,
        color: Theme.colors.textSecondary,
    },
    categoryTextActive: {
        color: Theme.colors.textOnPrimary,
        fontWeight: 'bold',
    },
    infoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F0F0',
        padding: Theme.spacing.md,
        borderRadius: Theme.roundness.md,
        marginBottom: Theme.spacing.xl,
        gap: 10,
    },
    infoText: {
        fontSize: 12,
        color: Theme.colors.textSecondary,
        flex: 1,
    },
    saveButton: {
        backgroundColor: Theme.colors.primary,
        borderRadius: Theme.roundness.lg,
        padding: Theme.spacing.lg,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        ...Theme.shadows.medium,
    },
    saveButtonText: {
        color: Theme.colors.textOnPrimary,
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default AddExpenseScreen;
