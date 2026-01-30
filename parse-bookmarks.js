/**
 * Chrome 书签解析脚本
 * 用于从 Chrome 书签文件中提取书签数据
 */

const fs = require('fs');
const path = require('path');

/**
 * 递归提取书签
 * @param {Object} node - 书签节点
 * @param {Array} result - 结果数组
 * @param {string} folderPath - 文件夹路径
 */
function extractBookmarks(node, result = [], folderPath = '') {
    if (!node) return result;

    // 如果是书签（URL）
    if (node.type === 'url' && node.url && node.name) {
        result.push({
            name: node.name,
            url: node.url,
            folder: folderPath
        });
    }

    // 如果是文件夹，递归处理子项
    if (node.type === 'folder' && node.children) {
        const newFolderPath = folderPath ? `${folderPath}/${node.name}` : node.name;
        node.children.forEach(child => {
            extractBookmarks(child, result, newFolderPath);
        });
    }

    // 如果有 children 但没有 type（根节点）
    if (!node.type && node.children) {
        node.children.forEach(child => {
            extractBookmarks(child, result, folderPath);
        });
    }

    return result;
}

/**
 * 主函数
 */
function main() {
    // Chrome 书签文件路径
    const bookmarksPath = 'C:\\Users\\Administrator\\AppData\\Local\\Google\\Chrome\\User Data\\Default\\Bookmarks';

    try {
        // 读取书签文件
        const bookmarksData = JSON.parse(fs.readFileSync(bookmarksPath, 'utf8'));

        // 提取书签栏的书签
        const bookmarkBarBookmarks = extractBookmarks(bookmarksData.roots.bookmark_bar);

        // 提取其他书签
        const otherBookmarks = extractBookmarks(bookmarksData.roots.other);

        // 合并所有书签
        const allBookmarks = [...bookmarkBarBookmarks, ...otherBookmarks];

        // 按文件夹分组
        const bookmarksByFolder = {};
        allBookmarks.forEach(bookmark => {
            const folder = bookmark.folder || '未分类';
            if (!bookmarksByFolder[folder]) {
                bookmarksByFolder[folder] = [];
            }
            bookmarksByFolder[folder].push({
                title: bookmark.name,
                url: bookmark.url,
                description: '', // 可以后续手动添加描述
                icon: '🔗' // 默认图标
            });
        });

        // 输出结果
        console.log('=== 书签统计 ===');
        console.log(`总书签数: ${allBookmarks.length}`);
        console.log(`文件夹数: ${Object.keys(bookmarksByFolder).length}`);
        console.log('\n=== 按文件夹分组 ===');
        Object.keys(bookmarksByFolder).forEach(folder => {
            console.log(`${folder}: ${bookmarksByFolder[folder].length} 个书签`);
        });

        // 保存为 JSON 文件
        const outputPath = path.join(__dirname, 'bookmarks-output.json');
        fs.writeFileSync(outputPath, JSON.stringify(bookmarksByFolder, null, 2), 'utf8');
        console.log(`\n书签数据已保存到: ${outputPath}`);

    } catch (error) {
        console.error('解析书签时出错:', error.message);
    }
}

// 运行主函数
main();
