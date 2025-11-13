import { Account, AccountType } from '../types';

export const accounts: Account[] = [
  // 資産
  {
    id: 'cash',
    name: '現金',
    type: AccountType.ASSET,
    description: '手元にある紙幣や硬貨',
    examples: ['現金を受け取った', '現金で支払った']
  },
  {
    id: 'deposits',
    name: '普通預金',
    type: AccountType.ASSET,
    description: '銀行の普通預金口座の残高',
    examples: ['銀行に預けた', '銀行から引き出した']
  },
  {
    id: 'accounts-receivable',
    name: '売掛金',
    type: AccountType.ASSET,
    description: '商品を売ったがまだ代金を受け取っていない金額',
    examples: ['商品を掛けで売った', '売掛金を回収した']
  },
  {
    id: 'inventory',
    name: '商品',
    type: AccountType.ASSET,
    description: '販売目的で保有している商品',
    examples: ['商品を仕入れた', '商品を売った']
  },
  {
    id: 'supplies',
    name: '消耗品',
    type: AccountType.ASSET,
    description: '事務用品や消耗品',
    examples: ['文房具を購入した']
  },
  {
    id: 'buildings',
    name: '建物',
    type: AccountType.ASSET,
    description: '所有する建物',
    examples: ['店舗を購入した']
  },
  {
    id: 'equipment',
    name: '備品',
    type: AccountType.ASSET,
    description: '机、椅子、パソコンなどの備品',
    examples: ['パソコンを購入した']
  },
  {
    id: 'land',
    name: '土地',
    type: AccountType.ASSET,
    description: '所有する土地',
    examples: ['土地を購入した']
  },

  // 負債
  {
    id: 'accounts-payable',
    name: '買掛金',
    type: AccountType.LIABILITY,
    description: '商品を仕入れたがまだ代金を支払っていない金額',
    examples: ['商品を掛けで仕入れた', '買掛金を支払った']
  },
  {
    id: 'notes-payable',
    name: '借入金',
    type: AccountType.LIABILITY,
    description: '銀行などから借りたお金',
    examples: ['銀行から借り入れた', '借入金を返済した']
  },
  {
    id: 'unearned-revenue',
    name: '前受金',
    type: AccountType.LIABILITY,
    description: '商品やサービスを提供する前に受け取った代金',
    examples: ['商品代金を前受けした']
  },

  // 純資産（資本）
  {
    id: 'capital',
    name: '資本金',
    type: AccountType.EQUITY,
    description: '事業を始めるときに出資したお金',
    examples: ['事業を開始した', '資本を追加した']
  },

  // 収益
  {
    id: 'sales',
    name: '売上',
    type: AccountType.REVENUE,
    description: '商品を売って得た収益',
    examples: ['商品を売った']
  },
  {
    id: 'service-revenue',
    name: '受取手数料',
    type: AccountType.REVENUE,
    description: 'サービスを提供して得た収益',
    examples: ['サービスを提供した']
  },
  {
    id: 'interest-income',
    name: '受取利息',
    type: AccountType.REVENUE,
    description: '預金などから受け取った利息',
    examples: ['預金利息を受け取った']
  },

  // 費用
  {
    id: 'purchases',
    name: '仕入',
    type: AccountType.EXPENSE,
    description: '商品を仕入れた費用',
    examples: ['商品を仕入れた']
  },
  {
    id: 'rent-expense',
    name: '支払家賃',
    type: AccountType.EXPENSE,
    description: '店舗や事務所の家賃',
    examples: ['家賃を支払った']
  },
  {
    id: 'utilities-expense',
    name: '水道光熱費',
    type: AccountType.EXPENSE,
    description: '電気・ガス・水道の費用',
    examples: ['電気代を支払った']
  },
  {
    id: 'salary-expense',
    name: '給料',
    type: AccountType.EXPENSE,
    description: '従業員への給料',
    examples: ['給料を支払った']
  },
  {
    id: 'communication-expense',
    name: '通信費',
    type: AccountType.EXPENSE,
    description: '電話・インターネットの費用',
    examples: ['電話代を支払った']
  },
  {
    id: 'supplies-expense',
    name: '消耗品費',
    type: AccountType.EXPENSE,
    description: '消耗品を使用した費用',
    examples: ['文房具を購入して使用した']
  },
  {
    id: 'travel-expense',
    name: '旅費交通費',
    type: AccountType.EXPENSE,
    description: '出張費や交通費',
    examples: ['出張の交通費を支払った']
  }
];
