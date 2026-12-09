(function () {
  'use strict';
  const T = window.TywKit, U = T.ui;

  // i18n：工具层词条（zh / en）。core.js 提供 T.i18n.t / T.i18n.add，缺失时回退中文。
  const t = (key, zh) => (T.i18n && typeof T.i18n.t === 'function') ? T.i18n.t(key, zh) : zh;
  const I18N_ENTRIES = [["tool.linux-perm.desc","数字 ↔ 符号 rwx 互转，含 setuid/setgid/sticky","Numeric ↔ symbolic rwx conversion incl. setuid/setgid/sticky"],
    ["tool.linux-perm.name","Linux 权限转换","Linux Permission Converter"],
    ["tool.linux-perm.permission","权限","Permission"],
    ["tool.linux-perm.local_only_never_executes","本地运行 · 不执行","Local only · Never executes"],
    ["tool.linux-perm.uiDesc","数字与符号权限互转，可生成 chmod 命令。仅生成文本，不在浏览器执行任何命令。","Convert numeric ↔ symbolic permissions and generate chmod commands. Text only, no command is executed."],
    ["tool.linux-perm.name_2","Linux 权限转换","Linux Permission Converter"],
    ["tool.linux-perm.convert","转换","Convert"],
    ["tool.linux-perm.generate_chmod_command","生成 chmod 命令","Generate chmod command"],
    ["tool.linux-perm.copy","复制","Copy"],
    ["tool.linux-perm.clear","清空","Clear"],
    ["tool.linux-perm.permission_755_rwxr_xr_x_4755","权限（755 / rwxr-xr-x / 4755）","Permission (755 / rwxr-xr-x / 4755)"],
    ["tool.linux-perm.target_type","目标类型","Target type"],
    ["tool.linux-perm.file","文件","File"],
    ["tool.linux-perm.directory","目录","Directory"],
    ["tool.linux-perm.chmod_target_name","chmod 目标名","chmod target name"],
    ["tool.linux-perm.directories_usually_755_files_usually_644_specia","目录通常需要 755，文件通常 644；特殊位为第 4 位八进制：4=setuid / 2=setgid / 1=sticky。","Directories usually 755, files usually 644; special bits use a 4th octal digit: 4=setuid / 2=setgid / 1=sticky."],
    ["tool.linux-perm.output_numeric_symbolic","OUTPUT · 数字 / 符号","OUTPUT · Numeric / Symbolic"],
    ["tool.linux-perm.output_chmod_command","OUTPUT · chmod 命令","OUTPUT · chmod command"],
    ["tool.linux-perm.waiting_to_convert","等待转换","Waiting to convert"],
    ["tool.linux-perm.permission_digits_must_be_0_7_e_g_755_invalid_ch","权限位只能是 0–7，例如 755；当前含非法字符，请改用 0–7 数字","Permission digits must be 0–7, e.g. 755; invalid character found, use 0–7 only"],
    ["tool.linux-perm.permission_digits_must_be_0_7_enter_3_digits_e_g","权限位只能是 0–7；请输入 3 位（如 644）或 4 位（如 4755）八进制权限","Permission digits must be 0–7; enter 3 digits (e.g. 644) or 4 digits (e.g. 4755)"],
    ["tool.linux-perm.symbolic_permission_must_be_9_chars_e_g_rwxr_xr_","符号权限长度必须是 9 位（如 rwxr-xr-x）或 10 位含特殊位（如 rwsr-xr-x）；请检查后重试","Symbolic permission must be 9 chars (e.g. rwxr-xr-x) or 10 with special bits (e.g. rwsr-xr-x); check and retry"],
    ["tool.linux-perm.symbolic_permission_allows_only_r_w_x_s_s_t_t_ch","符号权限只能包含 r / w / x / - / s / S / t / T；请检查非法字符","Symbolic permission allows only r / w / x / - / s / S / t / T; check invalid characters"],
    ["tool.linux-perm.permission_is_empty_enter_3_4_octal_digits_e_g_7","权限输入为空；请填写 3/4 位八进制（如 755）或 9/10 位符号串（如 rwxr-xr-x）","Permission is empty; enter 3/4 octal digits (e.g. 755) or a 9/10-char symbolic string (e.g. rwxr-xr-x)"],
    ["tool.linux-perm.numeric_permission","数字权限：","Numeric permission: "],
    ["tool.linux-perm.symbolic_permission","符号权限：","Symbolic permission: "],
    ["tool.linux-perm.owner_user","所有者 user","Owner (user)"],
    ["tool.linux-perm.group","所属组 group","Group"],
    ["tool.linux-perm.others","其他人 other","Others"],
    ["tool.linux-perm.none","无","None"],
    ["tool.linux-perm.special_bits","特殊位 special","Special bits"],
    ["tool.linux-perm.octal","八进制","Octal"],
    ["tool.linux-perm.subject","对象","Subject"],
    ["tool.linux-perm.directories_usually_755_files_usually_644","；目录通常需要 755，文件通常 644","; directories usually 755, files usually 644"],
    ["tool.linux-perm.converted","转换完成：","Converted: "],
    ["tool.linux-perm.copy_and_run_as_needed_this_page_never_executes","；复制后按需执行，本页面不执行","; copy and run as needed — this page never executes"],
    ["tool.linux-perm.generated_chmod_command","已生成 chmod 命令：","Generated chmod command: "],
    ["tool.linux-perm.cleared_enter_the_permission_again","已清空；请重新输入权限","Cleared; enter the permission again"],
    ["tool.command-cheat.desc","Linux / Git / Docker 命令与参数示例速查","Linux / Git / Docker commands and argument examples"],
    ["tool.command-cheat.name","命令行速查","Command Cheat Sheet"],
    ["tool.command-cheat.docker_commands","docker命令","docker commands"],
    ["tool.command-cheat.git_commands","git命令","git commands"],
    ["tool.command-cheat.command","命令","Command"],
    ["tool.command-cheat.local_only_never_executes","本地运行 · 不执行","Local only · Never executes"],
    ["tool.command-cheat.uiDesc","内置 130+ 条常用命令，关键词实时过滤。命令为静态展示，不执行且不会发送到任何服务器。","130+ common commands with live keyword filtering. Static display only — never executed or sent to any server."],
    ["tool.command-cheat.name_2","命令行速查","Command Cheat Sheet"],
    ["tool.command-cheat.copy_listed_commands","复制当前列表命令","Copy listed commands"],
    ["tool.command-cheat.clear_search","清空搜索","Clear search"],
    ["tool.command-cheat.search_command_description_example","搜索（命令 / 说明 / 示例）","Search (command / description / example)"],
    ["tool.command-cheat.e_g_add_log_ps","如 add / log / ps","e.g. add / log / ps"],
    ["tool.command-cheat.click_a_command_in_the_first_column_to_copy_stat","点击表格第一列的命令即可复制；仅展示文本，绝不在浏览器执行命令。","Click a command in the first column to copy; static display only, never executed in browser."],
    ["tool.command-cheat.waiting_to_filter","等待筛选","Waiting to filter"],
    ["tool.command-cheat.no_matching_command_try_add_log_ps_or_switch_lin","没有匹配命令，试试 add / log / ps；或切换 Linux / Git / Docker 分类。","No matching command; try add / log / ps, or switch Linux / Git / Docker category."],
    ["tool.command-cheat.command_try_another_keyword_or_category","」的命令；请换关键词或切换分类","\" command; try another keyword or category"],
    ["tool.command-cheat.no_match_in_this_category_for","当前分类下没有匹配「","No match in this category for \""],
    ["tool.command-cheat.example","参数示例","Example"],
    ["tool.command-cheat.description","说明","Description"],
    ["tool.command-cheat.command_click_to_copy","命令（点击复制）","Command (click to copy)"],
    ["tool.command-cheat.click_to_copy_this_command_static_display_not_ex","点击复制该命令（静态展示，不执行）","Click to copy this command (static display, not executed)"],
    ["tool.command-cheat.verify_before_pasting_into_a_terminal","；请自行核对后再粘贴到终端","; verify before pasting into a terminal"],
    ["tool.command-cheat.copied_command","已复制命令：","Copied command: "],
    ["tool.command-cheat.entries_static_display_only_never_executed"," 条）；静态展示，不执行"," entries); static display only, never executed"],
    ["tool.command-cheat.commands_total"," 条命令（共 "," commands (total "],
    ["tool.command-cheat.category"," 分类："," category: "],
    ["tool.command-cheat.current","当前 ","Current "],
    ["tool.command-cheat.no_commands_to_copy_adjust_the_search_term_first","当前没有可复制的命令；请先调整搜索词","No commands to copy; adjust the search term first"],
    ["tool.command-cheat.command_texts_copy_only_never_executed"," 条命令文本；仅复制，不执行"," command texts; copy only, never executed"],
    ["tool.command-cheat.copied","已复制 ","Copied "],
    ["tool.command-cheat.search_cleared","搜索已清空","Search cleared"],
    ["tool.docker-compose-gen.desc","表单生成 compose YAML 与等价 docker run","Generate compose YAML and equivalent docker run from a form"],
    ["tool.docker-compose-gen.name","Docker Compose 片段生成","Docker Compose Snippet Generator"],
    ["tool.docker-compose-gen.container","容器","Container"],
    ["tool.docker-compose-gen.local_only_never_executes","本地运行 · 不执行","Local only · Never executes"],
    ["tool.docker-compose-gen.uiDesc","由表单生成 compose YAML 与等价 docker run 命令。仅生成文本，不在浏览器执行任何命令。","Generate compose YAML and equivalent docker run from the form. Text only; no command is executed."],
    ["tool.docker-compose-gen.name_2","Docker Compose 片段生成","Docker Compose Snippet Generator"],
    ["tool.docker-compose-gen.generate_compose","生成 Compose","Generate Compose"],
    ["tool.docker-compose-gen.generate_docker_run","生成 docker run","Generate docker run"],
    ["tool.docker-compose-gen.copy","复制","Copy"],
    ["tool.docker-compose-gen.clear","清空","Clear"],
    ["tool.docker-compose-gen.service_name","服务名","Service name"],
    ["tool.docker-compose-gen.image_with_tag","镜像（含 tag）","Image (with tag)"],
    ["tool.docker-compose-gen.network_optional","网络（可空）","Network (optional)"],
    ["tool.docker-compose-gen.port_mappings_one_host_container_per_line","端口映射（每行 宿主:容器）","Port mappings (one host:container per line)"],
    ["tool.docker-compose-gen.environment_variables_one_k_v_per_line","环境变量（每行 K=V）","Environment variables (one K=V per line)"],
    ["tool.docker-compose-gen.volume_mappings_one_host_container_per_line","卷映射（每行 宿主:容器）","Volume mappings (one host:container per line)"],
    ["tool.docker-compose-gen.existing_compose_yaml_paste_or_import_from_schem","已有 Compose YAML（可粘贴，或从 schema-convert 带入）","Existing Compose YAML (paste or import from schema-convert)"],
    ["tool.docker-compose-gen.optional_when_filled_generate_compose_uses_this_","可留空；填写后『生成 Compose』将采用此文本","Optional; when filled, 'Generate Compose' uses this text"],
    ["tool.docker-compose-gen.copy_2","复制","Copy"],
    ["tool.docker-compose-gen.copy_3","复制","Copy"],
    ["tool.docker-compose-gen.waiting_to_generate","等待生成","Waiting to generate"],
    ["tool.docker-compose-gen.service_name_is_empty_enter_one_e_g_web_before_g","服务名为空；请填写服务名（如 web）后再生成","Service name is empty; enter one (e.g. web) before generating"],
    ["tool.docker-compose-gen.service_name_has_invalid_characters_use_letters_","服务名含非法字符；只能用字母、数字、下划线与连字符","Service name has invalid characters; use letters, digits, underscore and hyphen only"],
    ["tool.docker-compose-gen.image_is_empty_enter_one_e_g_nginx_1_25_before_g","镜像为空；请填写镜像（如 nginx:1.25）后再生成","Image is empty; enter one (e.g. nginx:1.25) before generating"],
    ["tool.docker-compose-gen.is_invalid_use_hostport_containerport_e_g_8080_8","」格式错误；应为 宿主端口:容器端口（如 8080:80）","\" is invalid; use hostPort:containerPort (e.g. 8080:80)"],
    ["tool.docker-compose-gen.port"," 行端口「"," port \""],
    ["tool.docker-compose-gen.line","第 ","line "],
    ["tool.docker-compose-gen.imported_yaml_used_as_output_review_it_clear_the","已采用导入的 YAML 作为输出 → 请核对内容；如需按表单重建，请清空 YAML 输入框后再生成","Imported YAML used as output → review it; clear the YAML box to rebuild from the form"],
    ["tool.docker-compose-gen.image_tag_is_latest_or_unspecified_pin_a_version","镜像 tag 为 latest（或未指定）；生产环境建议固定版本，避免不可复现","Image tag is latest (or unspecified); pin a version in production for reproducibility"],
    ["tool.docker-compose-gen.compose_yaml_generated_verify_ports_and_volumes_","已生成 Compose YAML；请核对端口与卷映射，再保存为 docker-compose.yml","Compose YAML generated; verify ports and volumes, then save as docker-compose.yml"],
    ["tool.docker-compose-gen.equivalent_docker_run_generated_text_only_never_","已生成等价 docker run 命令；仅生成文本，不在浏览器执行","Equivalent docker run generated; text only, never executed in browser"],
    ["tool.docker-compose-gen.yaml_imported_from_schema_convert_review_then_ge","已从 schema-convert 带入 YAML → 请核对后生成；也可清空 YAML 输入框改用表单生成","YAML imported from schema-convert → review then generate; clear the YAML box to use the form instead"],
    ["tool.docker-compose-gen.output_and_imported_yaml_cleared_form_fields_kep","已清空输出与导入 YAML；表单字段保留以便修改","Output and imported YAML cleared; form fields kept for editing"],
    ["tool.db-pool.desc","MySQL / PostgreSQL 连接池大小与超时经验估算","Heuristic pool size and timeout estimation for MySQL / PostgreSQL"],
    ["tool.db-pool.name","连接池参数估算","Connection Pool Estimator"],
    ["tool.db-pool.db_parameters","数据库参数","DB parameters"],
    ["tool.db-pool.connection_pool","连接池","Connection pool"],
    ["tool.db-pool.local_only_heuristic_estimate","本地运行 · 经验估算","Local only · Heuristic estimate"],
    ["tool.db-pool.uiDesc","按 Little’s Law 估算 pool_size，并受实例内存上限约束。结果为经验估算，需压测校准。","Estimate pool_size with Little's Law, capped by instance memory. Heuristic estimate, calibrate with load tests."],
    ["tool.db-pool.name_2","连接池参数估算","Connection Pool Estimator"],
    ["tool.db-pool.estimate","估算","Estimate"],
    ["tool.db-pool.copy_advice","复制建议","Copy advice"],
    ["tool.db-pool.clear","清空","Clear"],
    ["tool.db-pool.database","数据库","Database"],
    ["tool.db-pool.peak_qps","最大 QPS","Peak QPS"],
    ["tool.db-pool.average_query_latency_ms","平均查询耗时 (ms)","Average query latency (ms)"],
    ["tool.db-pool.instance_memory_gb","实例内存 (GB)","Instance memory (GB)"],
    ["tool.db-pool.est_memory_per_connection_mb","单连接估算内存 (MB)","Est. memory per connection (MB)"],
    ["tool.db-pool.formula_concurrency_qps_latency_s_pool_size_ceil","公式：并发 ≈ QPS × 耗时(s)；pool_size ≈ ceil(并发 × 1.2)，再与 内存MB×0.3 / 单连接MB 取较小值。","Formula: concurrency ≈ QPS × latency(s); pool_size ≈ ceil(concurrency × 1.2), then min with memoryMB×0.3 / perConnMB."],
    ["tool.db-pool.waiting_to_estimate","等待估算","Waiting to estimate"],
    ["tool.db-pool.invalid_must_be_a_number_0_fix_it_and_click_esti","填写无效（需 > 0 的数字）；请修正后重新点『估算』"," invalid (must be a number > 0); fix it and click 'Estimate' again"],
    ["tool.db-pool.peak_qps_2","最大 QPS","Peak QPS"],
    ["tool.db-pool.average_query_latency","平均查询耗时","Average query latency"],
    ["tool.db-pool.instance_memory","实例内存","Instance memory"],
    ["tool.db-pool.est_memory_per_connection","单连接估算内存","Est. memory per connection"],
    ["tool.db-pool.peak_qps_exceeds_1e6_check_the_unit_e_g_daily_re","最大 QPS 超过 1e6；请确认单位是否填错（例如误把每天请求数当成每秒）","Peak QPS exceeds 1e6; check the unit (e.g. daily requests entered as per-second)"],
    ["tool.db-pool.memory_limit",", 内存上限 ",", memory limit "],
    ["tool.db-pool.min_little_s_law_value","min(Little’s Law 值 ","min(Little's Law value "],
    ["tool.db-pool.pool_size_suggested","pool_size（建议）","pool_size (suggested)"],
    ["tool.db-pool.about_2_average_latency_at_least_100ms","约为平均耗时的 2 倍，至少 100ms","About 2× average latency, at least 100ms"],
    ["tool.db-pool.connection_wait_timeout","连接等待超时","Connection wait timeout"],
    ["tool.db-pool.about_25_of_pool_size","约 pool_size 的 25%","About 25% of pool_size"],
    ["tool.db-pool.minimum_idle_connections","最小空闲连接 idle","Minimum idle connections"],
    ["tool.db-pool.recycle_periodically_to_avoid_long_lived_connect","定期回收，避免长连接状态漂移","Recycle periodically to avoid long-lived connection drift"],
    ["tool.db-pool.max_connection_lifetime","连接最大生命周期","Max connection lifetime"],
    ["tool.db-pool.description","说明","Description"],
    ["tool.db-pool.suggested_value","建议值","Suggested value"],
    ["tool.db-pool.parameter","参数","Parameter"],
    ["tool.db-pool.concurrency","并发 ≈ ","Concurrency ≈ "],
    ["tool.db-pool.memory_limit_floor","\n内存上限 = floor(","\nmemory limit = floor("],
    ["tool.db-pool.final_suggested_pool_size","\n最终建议 pool_size = ","\nfinal suggested pool_size = "],
    ["tool.db-pool.heuristic_estimate_calibrate_with_load_tests_use","\n\n经验估算，需压测校准：以上为启发式估算，请以真实压测的 QPS / P99 延迟 / 连接等待队列为准。","\n\nHeuristic estimate, calibrate with load tests: use measured QPS / P99 latency / wait queue as ground truth."],
    ["tool.db-pool.please_reconfirm_qps_unit","（QPS 单位请再确认）","(please reconfirm QPS unit)"],
    ["tool.db-pool.heuristic_estimate_calibrate_with_load_tests","；经验估算，需压测校准","; heuristic estimate, calibrate with load tests"],
    ["tool.db-pool.estimated_pool_size","估算完成：pool_size=","Estimated: pool_size="],
    ["tool.db-pool.estimate_cleared_fix_inputs_and_estimate_again","已清空估算结果；请修正输入后重新估算","Estimate cleared; fix inputs and estimate again"],
    ["tool.redis-key.desc","生成规范 key 示例、TTL 经验建议与避坑清单","Generate standard key samples, heuristic TTLs and pitfalls"],
    ["tool.redis-key.name","Redis Key 命名与 TTL 速查","Redis Key Naming & TTL Reference"],
    ["tool.redis-key.naming_style","命名规范","Naming style"],
    ["tool.redis-key.cache","缓存","Cache"],
    ["tool.redis-key.local_only_offline","本地运行 · 不联网","Local only · Offline"],
    ["tool.redis-key.uiDesc","按 {biz}:{obj}:{id} 生成规范 key，附 TTL 经验值与风险提示。仅生成文本，不连接 Redis。","Generate standard keys as {biz}:{obj}:{id} with heuristic TTLs and risk tips. Text only; no Redis connection."],
    ["tool.redis-key.name_2","Redis Key 命名与 TTL 速查","Redis Key Naming & TTL Reference"],
    ["tool.redis-key.generate_key_samples","生成 Key 示例","Generate key samples"],
    ["tool.redis-key.generate_ttl_advice","生成 TTL 建议","Generate TTL advice"],
    ["tool.redis-key.copy","复制","Copy"],
    ["tool.redis-key.clear","清空","Clear"],
    ["tool.redis-key.business_name_biz","业务名 biz","Business name (biz)"],
    ["tool.redis-key.object_name_obj","对象名 obj","Object name (obj)"],
    ["tool.redis-key.id_optional","ID（可空）","ID (optional)"],
    ["tool.redis-key.naming_style_2","命名规范","Naming style"],
    ["tool.redis-key.data_type","数据类型","Data type"],
    ["tool.redis-key.copy_2","复制","Copy"],
    ["tool.redis-key.output_key_samples","OUTPUT · Key 示例","OUTPUT · Key samples"],
    ["tool.redis-key.copy_3","复制","Copy"],
    ["tool.redis-key.output_ttl_risks","OUTPUT · TTL / 风险","OUTPUT · TTL / Risks"],
    ["tool.redis-key.waiting_to_generate","等待生成","Waiting to generate"],
    ["tool.redis-key.business_and_object_names_cannot_be_empty_fill_t","业务名与对象名不能为空；请填写后再生成 key","Business and object names cannot be empty; fill them before generating keys"],
    ["tool.redis-key.spaces_colons_replaced_with","空格/冒号已替换为 -","Spaces/colons replaced with -"],
    ["tool.redis-key.id_empty_pattern_id_generated_not_a_concrete_val","ID 为空，已生成模式串 {id}（不是具体值）","ID empty, pattern {id} generated (not a concrete value)"],
    ["tool.redis-key.main_object_key","主对象 key","Main object key"],
    ["tool.redis-key.detail_cache","详情缓存","Detail cache"],
    ["tool.redis-key.related_id_list","关联 ID 列表","Related ID list"],
    ["tool.redis-key.distributed_lock","分布式锁","Distributed lock"],
    ["tool.redis-key.counter","计数","Counter"],
    ["tool.redis-key.suggested_type","建议类型","Suggested type"],
    ["tool.redis-key.key_sample","Key 示例","Key sample"],
    ["tool.redis-key.usage","用途","Usage"],
    ["tool.redis-key.ttl_values_are_heuristic","；TTL 均为经验值","; TTL values are heuristic"],
    ["tool.redis-key.key_example_s"," 个 key 示例"," key example(s)"],
    ["tool.redis-key.generated","已生成 ","Generated "],
    ["tool.redis-key.heuristic_tune_to_update_frequency_and_acceptabl","经验值：按更新频率与可接受脏读时间调整","Heuristic: tune to update frequency and acceptable stale-read window"],
    ["tool.redis-key.cached_data","缓存数据","Cached data"],
    ["tool.redis-key.heuristic_expire_after_30_minutes_idle","经验值：30 分钟无操作过期","Heuristic: expire after 30 minutes idle"],
    ["tool.redis-key.session","会话 session","Session"],
    ["tool.redis-key.heuristic_cover_the_business_retry_window_usuall","经验值：覆盖业务重试窗口（通常为 24 小时）","Heuristic: cover the business retry window (usually 24h)"],
    ["tool.redis-key.idempotency_key","幂等键","Idempotency key"],
    ["tool.redis-key.heuristic_must_exceed_the_longest_business_execu","经验值：需大于最长业务执行时间","Heuristic: must exceed the longest business execution time"],
    ["tool.redis-key.distributed_lock_2","分布式锁","Distributed lock"],
    ["tool.redis-key.description","说明","Description"],
    ["tool.redis-key.ttl_advice","TTL 建议","TTL advice"],
    ["tool.redis-key.scenario","场景","Scenario"],
    ["tool.redis-key.mitigation","规避建议","Mitigation"],
    ["tool.redis-key.risk","风险","Risk"],
    ["tool.redis-key.split_into_hash_fields_or_shards_to_avoid_readin","拆分为 Hash 字段或分片，避免一次性读取超大 value","Split into Hash fields or shards to avoid reading oversized values"],
    ["tool.redis-key.big_key_single_key_too_large","大 key（单 key 过大）","Big key (single key too large)"],
    ["tool.redis-key.local_cache_randomized_expiry_to_avoid_simultane","本地缓存 + 随机过期时间，避免同一时刻集体失效","Local cache + randomized expiry to avoid simultaneous invalidation"],
    ["tool.redis-key.hot_key_concentrated_access","热 key（访问集中）","Hot key (concentrated access)"],
    ["tool.redis-key.set_expire_explicitly_cache_keys_should_not_live","显式设置 expire；缓存类 key 不应永久保留","Set expire explicitly; cache keys should not live forever"],
    ["tool.redis-key.no_ttl_never_expires","无 TTL（永不过期）","No TTL (never expires)"],
    ["tool.redis-key.jitter_ttl_to_avoid_bulk_simultaneous_expiry","TTL 加随机抖动，避免批量同时过期","Jitter TTL to avoid bulk simultaneous expiry"],
    ["tool.redis-key.cache_avalanche","缓存雪崩","Cache avalanche"],
    ["tool.redis-key.risks_split_big_keys_local_cache_for_hot_keys_al","\n\n风险提示：大 key 拆分 / 热 key 本地缓存 / 所有缓存必须设 TTL / TTL 加随机抖动。","\n\nRisks: split big keys / local cache for hot keys / always set TTL / jitter TTL."],
    ["tool.redis-key.ttl_advice_generated_values_are_heuristic_tune_t","TTL 建议已生成；以上数值均为经验值，请按业务 SLA 调整","TTL advice generated; values are heuristic — tune to your SLA"],
    ["tool.redis-key.cleared_generate_again","已清空；请重新生成","Cleared; generate again"],
    ["tool.redis-key.invalid_json","JSON 无效","Invalid JSON"],
    ["tool.redis-key.check_quotes_commas"," 行），请检查引号/逗号：",") — check quotes/commas: "],
    ["tool.redis-key.column_failed_to_parse_line"," 列解析失败（第 "," column failed to parse (line "],
    ["tool.redis-key.line","第 ","line "],
    ["tool.redis-key.xml_parse_failed_check_tag_closure_and_attribute","XML 解析失败：请检查标签闭合与属性引号","XML parse failed: check tag closure and attribute quotes"],
    ["tool.redis-key.xml_parse_failed_no_root_element","XML 解析失败：未找到根节点","XML parse failed: no root element"],
    ["tool.ops.desc","JSON / XML / 纯文本消息体格式化与幂等键示例","JSON / XML / plain-text message formatting with idempotency key samples"],
    ["tool.ops.name","MQ 消息体格式化","MQ Message Formatter"],
    ["tool.ops.idempotency_key","幂等键","Idempotency key"],
    ["tool.ops.message_body","消息体","Message body"],
    ["tool.ops.local_only_offline","本地运行 · 不联网","Local only · Offline"],
    ["tool.ops.uiDesc","整理消息体、生成幂等键示例与消费伪代码。仅在本地解析文本，不连接任何消息队列。","Format message bodies, generate idempotency key samples and consumer pseudocode. Parsed locally; no MQ connection."],
    ["tool.ops.name_2","MQ 消息体格式化","MQ Message Formatter"],
    ["tool.ops.format","格式化","Format"],
    ["tool.ops.check","校验","Check"],
    ["tool.ops.generate_consumer_sample","生成消费示例","Generate consumer sample"],
    ["tool.ops.copy","复制","Copy"],
    ["tool.ops.clear","清空","Clear"],
    ["tool.ops.message_format","消息格式","Message format"],
    ["tool.ops.plain_text","纯文本","Plain text"],
    ["tool.ops.include_idempotency_key_sample"," 追加幂等键示例"," include idempotency key sample"],
    ["tool.ops.message_body_max_200kb","消息体（上限 200KB）","Message body (max 200KB)"],
    ["tool.ops.copy_2","复制","Copy"],
    ["tool.ops.output_formatted_fields","OUTPUT · 格式化结果 / 字段","OUTPUT · Formatted / Fields"],
    ["tool.ops.copy_3","复制","Copy"],
    ["tool.ops.output_idempotency_consumer","OUTPUT · 幂等键 / 消费伪代码","OUTPUT · Idempotency / Consumer"],
    ["tool.ops.waiting_to_format","等待格式化","Waiting to format"],
    ["tool.ops.message_body_is_empty_paste_content_before_forma","消息体为空；请粘贴消息内容后再格式化","Message body is empty; paste content before formatting"],
    ["tool.ops.kb_truncate_or_split_and_retry","KB）；请截断或拆分后重试","KB); truncate or split and retry"],
    ["tool.ops.message_body_exceeds_200kb_current","消息体超过 200KB 上限（当前 ","Message body exceeds 200KB (current: "],
    ["tool.ops.sample_value_truncated","示例值（截断）","Sample value (truncated)"],
    ["tool.ops.type","类型","Type"],
    ["tool.ops.field","字段","Field"],
    ["tool.ops.validated_by_domparser","已通过 DOMParser 校验","Validated by DOMParser"],
    ["tool.ops.parse_status","解析状态","Parse status"],
    ["tool.ops.unknown","未知","Unknown"],
    ["tool.ops.root_node","根节点","Root node"],
    ["tool.ops.content","内容","Content"],
    ["tool.ops.description","说明","Description"],
    ["tool.ops.line_endings_normalized_only_no_semantic_parsing","仅换行规整，不做语义解析","Line endings normalized only; no semantic parsing"],
    ["tool.ops.processing","处理","Processing"],
    ["tool.ops.characters","字符数","Characters"],
    ["tool.ops.lines","行数","Lines"],
    ["tool.ops.value","值","Value"],
    ["tool.ops.statistic","统计","Statistic"],
    ["tool.ops.consumer_pseudocode_template_never_executed_in_b","// 消费伪代码（模板，不在浏览器执行）\n","// Consumer pseudocode (template, never executed in browser)\n"],
    ["tool.ops.message_body_2"," 解析消息体\n"," message body\n"],
    ["tool.ops.const_msg_parse_raw_1_parse_by","  const msg = parse(raw);                       // 1. 按 ","  const msg = parse(raw);                       // 1. parse by "],
    ["tool.ops.if_key_return_nack_missing_idempotency_key_2_val","  if (!key) return nack(\"缺少幂等键\");          // 2. 校验幂等键\n","  if (!key) return nack(\"missing idempotency key\");          // 2. validate idempotency key\n"],
    ["tool.ops.if_await_store_exists_key_return_ack_already_con","  if (await store.exists(key)) return ack();     //    已消费则直接确认\n","  if (await store.exists(key)) return ack();     //    already consumed: ack directly\n"],
    ["tool.ops.await_handlebusiness_msg_body_msg_3_business_han","  await handleBusiness(msg.body || msg);        // 3. 业务处理\n","  await handleBusiness(msg.body || msg);        // 3. business handling\n"],
    ["tool.ops.await_store_set_key_1_ttl_4_store_idempotency_ke","  await store.set(key, 1, TTL);                  // 4. 记录幂等键\n","  await store.set(key, 1, TTL);                  // 4. store idempotency key\n"],
    ["tool.ops.idempotency_key_sample_business_domain_entity_id","// 幂等键示例（经验做法：业务域 + 实体 ID + 事件类型 + 时间戳/哈希）\n","// Idempotency key sample (business domain + entity ID + event type + timestamp/hash)\n"],
    ["tool.ops.custom_unique_id","自定义唯一 ID","custom unique ID"],
    ["tool.ops.see_msg_idempotencykey","见 msg.idempotencyKey","see msg.idempotencyKey"],
    ["tool.ops.idempotency_key_ttl_86400s_heuristic_must_cover_","// 幂等键 TTL 建议 86400s（经验值），需覆盖最大重试窗口","// Idempotency key TTL 86400s (heuristic), must cover the max retry window"],
    ["tool.ops.include_idempotency_key_sample_is_unchecked","// 未勾选「追加幂等键示例」","// 'Include idempotency key sample' is unchecked"],
    ["tool.ops.message_formatted_field_table_shows_first_30_ite"," 消息格式化完成；字段表仅展示前 30 项，消费代码为模板不执行"," message formatted; field table shows first 30 items; consumer code is a template, not executed"],
    ["tool.ops.parse_failed_check_the_message_format","解析失败：请检查消息格式","Parse failed: check the message format"],
    ["tool.ops.message_body_is_empty_enter_content_before_valid","消息体为空；无法校验，请先填写内容","Message body is empty; enter content before validating"],
    ["tool.ops.message_body_exceeds_200kb_split_it_before_valid","消息体超过 200KB 上限；请拆分后再校验","Message body exceeds 200KB; split it before validating"],
    ["tool.ops.syntax_ok_verify_business_fields_and_idempotency"," 语法校验通过；请再核对业务字段与幂等键是否齐全"," syntax OK; verify business fields and idempotency key"],
    ["tool.ops.validation_failed","校验失败","Validation failed"],
    ["tool.ops.consumer_pseudocode_generated_adapt_ack_nack_and","消费伪代码已生成；请按实际客户端 SDK 改写 ack/nack 与存储部分","Consumer pseudocode generated; adapt ack/nack and storage to your SDK"],
    ["tool.ops.output_cleared_paste_the_message_body_again","已清空输出；请重新粘贴消息体","Output cleared; paste the message body again"],
    ["tool.es-query.desc","term/match/range/bool/aggs/highlight 模板与等价 curl","term/match/range/bool/aggs/highlight templates with equivalent curl"],
    ["tool.es-query.name","Elasticsearch Query DSL 模板","Elasticsearch Query DSL Templates"],
    ["tool.es-query.query","查询","Query"],
    ["tool.es-query.local_only_offline","本地运行 · 不联网","Local only · Offline"],
    ["tool.es-query.uiDesc","按场景生成 DSL 与等价 curl。仅生成文本，不会发起任何真实请求。","Generate DSL and equivalent curl by scenario. Text only; no real request is sent."],
    ["tool.es-query.name_2","Elasticsearch Query DSL 模板","Elasticsearch Query DSL Templates"],
    ["tool.es-query.generate_dsl","生成 DSL","Generate DSL"],
    ["tool.es-query.generate_curl","生成 curl","Generate curl"],
    ["tool.es-query.copy","复制","Copy"],
    ["tool.es-query.clear","清空","Clear"],
    ["tool.es-query.field_name","字段名","Field name"],
    ["tool.es-query.value_start_for_range","值（起始值）","Value (start for range)"],
    ["tool.es-query.end_value_for_range","结束值（range 用）","End value (for range)"],
    ["tool.es-query.index_name","索引名","Index name"],
    ["tool.es-query.es_endpoint","ES 地址","ES endpoint"],
    ["tool.es-query.range_needs_numbers_or_date_strings_e_g_100_or_2","range 需要数字或日期字符串（如 100 或 2026-01-01）；值会经 JSON 自动转义，curl 内单引号会按 shell 规则转义。","range needs numbers or date strings (e.g. 100 or 2026-01-01); values are JSON-escaped and single quotes in curl are shell-escaped."],
    ["tool.es-query.copy_2","复制","Copy"],
    ["tool.es-query.copy_3","复制","Copy"],
    ["tool.es-query.output_curl_display_only","OUTPUT · curl（仅展示）","OUTPUT · curl (display only)"],
    ["tool.es-query.waiting_to_generate","等待生成","Waiting to generate"],
    ["tool.es-query.template_verify_fields_and_values_then_click_gen"," 模板 → 请核对字段与值后重新点『生成 DSL』"," template → verify fields and values, then click 'Generate DSL' again"],
    ["tool.es-query.switched_to","已切换到 ","Switched to "],
    ["tool.es-query.field_name_is_empty_enter_one_e_g_status_before_","字段名为空；请填写字段名（如 status）后再生成","Field name is empty; enter one (e.g. status) before generating"],
    ["tool.es-query.index_name_is_empty_enter_one_e_g_orders_before_","索引名为空；请填写索引名（如 orders）后再生成","Index name is empty; enter one (e.g. orders) before generating"],
    ["tool.es-query.range_needs_numbers_or_date_strings_e_g_100_or_2_2","range 需数字或日期字符串（如 100 或 2026-01-01）；当前值无法识别，请修正后重试","range needs numbers or date strings (e.g. 100 or 2026-01-01); current value unrecognized, fix and retry"],
    ["tool.es-query.dsl_generated_text_only_no_real_request_sent"," DSL 已生成；仅生成文本，不发起真实请求"," DSL generated; text only, no real request sent"],
    ["tool.es-query.curl_generated_single_quotes_shell_escaped_revie","curl 已生成（单引号已按 shell 规则转义）；请自行核对后再执行，本页面不发起请求","curl generated (single quotes shell-escaped); review before running — this page sends no requests"],
    ["tool.es-query.field_or_index_name_is_empty_and_generation_is_d","字段名或索引名为空，生成按钮已禁用；请填写后再生成","Field or index name is empty and generation is disabled; fill both before generating"],
    ["tool.es-query.output_cleared_generate_again","已清空输出；请重新生成","Output cleared; generate again"],
    ["tool.port-reference.desc","端口 ↔ 服务名 ↔ 说明反查，80+ 条静态表","Port ↔ service ↔ description lookup, 90+ static entries"],
    ["tool.port-reference.name","端口与服务速查","Port & Service Reference"],
    ["tool.port-reference.reference","速查","Reference"],
    ["tool.port-reference.port","端口","Port"],
    ["tool.port-reference.local_only_static_data","本地运行 · 静态","Local only · Static data"],
    ["tool.port-reference.uiDesc","内置 90+ 条常用端口，支持端口 / 服务 / 说明关键字过滤与分类筛选。仅静态展示。","90+ common ports with port/service/description filtering and category tabs. Static display only."],
    ["tool.port-reference.name_2","端口与服务速查","Port & Service Reference"],
    ["tool.port-reference.copy_current_port_list","复制当前端口列表","Copy current port list"],
    ["tool.port-reference.clear_search","清空搜索","Clear search"],
    ["tool.port-reference.all","全部","All"],
    ["tool.port-reference.all_2","全部","All"],
    ["tool.port-reference.common","常用","Common"],
    ["tool.port-reference.common_2","常用","Common"],
    ["tool.port-reference.database","数据库","Database"],
    ["tool.port-reference.database_2","数据库","Database"],
    ["tool.port-reference.middleware","中间件","Middleware"],
    ["tool.port-reference.middleware_2","中间件","Middleware"],
    ["tool.port-reference.cloud","云","Cloud"],
    ["tool.port-reference.cloud_2","云","Cloud"],
    ["tool.port-reference.search_port_service_description","搜索（端口 / 服务 / 说明）","Search (port / service / description)"],
    ["tool.port-reference.e_g_3306_redis_database","如 3306 / redis / 数据库","e.g. 3306 / redis / database"],
    ["tool.port-reference.all_services_sharing_a_port_are_listed_click_a_p","同一端口对应多个服务时会全部列出；点击端口单元格可复制端口号。","All services sharing a port are listed; click a port cell to copy it."],
    ["tool.port-reference.waiting_to_filter","等待筛选","Waiting to filter"],
    ["tool.port-reference.all_3","全部","All"],
    ["tool.port-reference.all_4","全部","All"],
    ["tool.port-reference.port_or_service_not_found_try_22_80_3306_redis_o","未收录该端口或服务；请试试 22 / 80 / 3306 / redis，或切换分类。","Port or service not found; try 22 / 80 / 3306 / redis, or switch category."],
    ["tool.port-reference.no_match_under_current_filters_try_another_keywo","当前条件下没有匹配结果；请更换关键词或选择「全部」分类","No match under current filters; try another keyword or the 'All' category"],
    ["tool.port-reference.description","说明","Description"],
    ["tool.port-reference.category","分类","Category"],
    ["tool.port-reference.protocol","协议","Protocol"],
    ["tool.port-reference.service","服务","Service"],
    ["tool.port-reference.port_2","端口","Port"],
    ["tool.port-reference.click_to_copy_the_port_number","点击复制端口号","Click to copy the port number"],
    ["tool.port-reference.static_data_verify_against_your_environment","；静态数据请以实际环境为准","; static data, verify against your environment"],
    ["tool.port-reference.copied_port","已复制端口 ","Copied port "],
    ["tool.port-reference.entries_port_usage_varies_by_environment"," 条）；端口占用因环境而异，请以实际为准"," entries); port usage varies by environment"],
    ["tool.port-reference.results_table_has"," 条结果（表内共 "," results (table has "],
    ["tool.port-reference.total","共 ","Total "],
    ["tool.port-reference.all_5","全部","All"],
    ["tool.port-reference.no_ports_to_copy_adjust_the_filter_first","当前没有可复制的端口；请先调整筛选条件","No ports to copy; adjust the filter first"],
    ["tool.port-reference.ports_deduplicated"," 条端口（去重后）"," ports (deduplicated)"],
    ["tool.port-reference.copied","已复制 ","Copied "],
    ["tool.port-reference.all_6","全部","All"],
    ["tool.env-check.desc","校验 .env 并生成脱敏 .env.example","Validate .env and generate a masked .env.example"],
    ["tool.env-check.name",".env 格式校验",".env Format Checker"],
    ["tool.env-check.secret","密钥","Secret"],
    ["tool.env-check.environment_variable","环境变量","Environment variable"],
    ["tool.env-check.local_only_no_upload","本地运行 · 不上传","Local only · No upload"],
    ["tool.env-check.uiDesc","逐行校验 KEY=VALUE、检测重复键与疑似密钥，并生成脱敏 .env.example。不要提交真实 .env 到仓库。","Line-by-line KEY=VALUE validation, duplicate and suspected-secret detection, plus a masked .env.example. Never commit a real .env."],
    ["tool.env-check.name_2",".env 格式校验",".env Format Checker"],
    ["tool.env-check.check","校验","Check"],
    ["tool.env-check.generate_env_example","生成 .env.example","Generate .env.example"],
    ["tool.env-check.copy","复制","Copy"],
    ["tool.env-check.clear","清空","Clear"],
    ["tool.env-check.detect_duplicate_keys"," 检测重复键"," detect duplicate keys"],
    ["tool.env-check.detect_suspected_secrets"," 检测疑似密钥"," detect suspected secrets"],
    ["tool.env-check.env_content_max_2000_lines_200kb",".env 内容（上限 2000 行，最多 200KB）",".env content (max 2000 lines, 200KB)"],
    ["tool.env-check.rules_key_must_match_a_z_a_z0_9_inside_values_is","规则：KEY 需匹配 ^[A-Z_][A-Z0-9_]*=；值中的 = 原样保留；# 注释与空行跳过。不要提交真实 .env 到仓库。","Rules: KEY must match ^[A-Z_][A-Z0-9_]*=; '=' inside values is preserved; # comments and blank lines skipped. Never commit a real .env."],
    ["tool.env-check.copy_issue_lines","复制问题行","Copy issue lines"],
    ["tool.env-check.output_line_by_line_check","OUTPUT · 逐行校验","OUTPUT · Line-by-line check"],
    ["tool.env-check.generated_result","生成后显示…","Generated result…"],
    ["tool.env-check.copy_2","复制","Copy"],
    ["tool.env-check.output_env_example_masked","OUTPUT · .env.example（脱敏）","OUTPUT · .env.example (masked)"],
    ["tool.env-check.waiting_to_check","等待校验","Waiting to check"],
    ["tool.env-check.lines_split_the_file_before_validating"," 行）；请拆分文件再校验"," lines); split the file before validating"],
    ["tool.env-check.exceeds_the_2000_line_limit_current","超过 2000 行上限（当前 ","Exceeds the 2000-line limit (current: "],
    ["tool.env-check.content_exceeds_200kb_split_the_file_and_retry","内容超过 200KB 上限；请拆分文件后重试","Content exceeds 200KB; split the file and retry"],
    ["tool.env-check.invalid_format_expected_key_value_key_starts_wit","格式错误：应为 KEY=VALUE，KEY 以大写字母或下划线开头（当前行无法解析）","Invalid format: expected KEY=VALUE, key starts with uppercase letter or underscore (line cannot be parsed)"],
    ["tool.env-check.raw","；原文：","; raw: "],
    ["tool.env-check.line"," 行："," line: "],
    ["tool.env-check.line_2","第 ","line "],
    ["tool.env-check.invalid","（无效）","(invalid)"],
    ["tool.env-check.value_contains_spaces_without_quotes_wrap_it_in_","值含空格但缺少引号，建议加双引号","Value contains spaces without quotes; wrap it in double quotes"],
    ["tool.env-check.lines"," 行）"," lines)"],
    ["tool.env-check.duplicate_key_first_seen_on_line","重复键（首次在第 ","Duplicate key (first seen on line "],
    ["tool.env-check.suspected_secret_masked","疑似密钥，已脱敏","Suspected secret, masked"],
    ["tool.env-check.key","；键：","; key: "],
    ["tool.env-check.line_3"," 行："," line: "],
    ["tool.env-check.line_4","第 ","line "],
    ["tool.env-check.comment_blank","（注释/空行）","(comment/blank)"],
    ["tool.env-check.skipped","跳过","Skipped"],
    ["tool.env-check.issue","问题","Issue"],
    ["tool.env-check.value_masked","值（脱敏）","Value (masked)"],
    ["tool.env-check.key_2","键","Key"],
    ["tool.env-check.line_5","行号","Line"],
    ["tool.env-check.issue_s_marked_per_line_validation_continued_fix"," 处问题（已逐行标注，未中断校验）；请修正后再生成 .env.example"," issue(s) (marked per line, validation continued); fix them before generating .env.example"],
    ["tool.env-check.found","共发现 ","Found "],
    ["tool.env-check.valid_key_s_no_format_duplicate_secret_issues_ne"," 个有效键，无格式/重复/密钥问题；仍请勿提交真实 .env"," valid key(s), no format/duplicate/secret issues; never commit a real .env"],
    ["tool.env-check.validation_passed","校验通过：","Validation passed: "],
    ["tool.env-check.never_commit_a_real_env_keep_real_values_local","# 不要提交真实 .env 到仓库；真实值请本地保留","# Never commit a real .env; keep real values local"],
    ["tool.env-check.env_example_generated_by_env_check_review_before","# .env.example — 由 env-check 生成，请核对后提交","# .env.example — generated by env-check, review before committing"],
    ["tool.env-check.masked_env_example_generated_suspected_secrets_r","已生成脱敏 .env.example；疑似密钥已替换为 ******，请人工确认后再提交","Masked .env.example generated; suspected secrets replaced with ******, review before committing"],
    ["tool.env-check.no_issue_lines_to_copy_click_check_and_fix_them_","当前没有待复制的问题行；请先点『校验』并修正问题","No issue lines to copy; click 'Check' and fix them first"],
    ["tool.env-check.output_cleared_paste_env_content_again","已清空输出；请重新粘贴 .env 内容","Output cleared; paste .env content again"],
    ["tool.nginx-snippet.desc","静态站 / 反代 / SPA fallback / Gzip / HTTPS 片段","Static site / reverse proxy / SPA fallback / Gzip / HTTPS snippets"],
    ["tool.nginx-snippet.name","Nginx 配置片段生成","Nginx Config Snippet Generator"],
    ["tool.nginx-snippet.config_snippet","配置片段","Config snippet"],
    ["tool.nginx-snippet.reverse_proxy","反向代理","Reverse proxy"],
    ["tool.nginx-snippet.local_only_syntax_not_checked","本地运行 · 不校验语法","Local only · Syntax not checked"],
    ["tool.nginx-snippet.uiDesc","按场景生成 nginx 配置文本。仅生成片段，不校验 nginx 语法，请使用 nginx -t 验证后再加载。","Generate nginx config text by scenario. Snippets only; syntax is not validated — run nginx -t before loading."],
    ["tool.nginx-snippet.name_2","Nginx 配置片段生成","Nginx Config Snippet Generator"],
    ["tool.nginx-snippet.generate_config","生成配置","Generate config"],
    ["tool.nginx-snippet.copy","复制","Copy"],
    ["tool.nginx-snippet.clear","清空","Clear"],
    ["tool.nginx-snippet.scenario","场景","Scenario"],
    ["tool.nginx-snippet.static_site","静态站","Static site"],
    ["tool.nginx-snippet.reverse_proxy_2","反向代理","Reverse proxy"],
    ["tool.nginx-snippet.domain","域名","Domain"],
    ["tool.nginx-snippet.root_path","root 路径","root path"],
    ["tool.nginx-snippet.upstream_address_for_reverse_proxy","上游地址（反代用）","Upstream address (for reverse proxy)"],
    ["tool.nginx-snippet.copy_2","复制","Copy"],
    ["tool.nginx-snippet.output_nginx_config","OUTPUT · nginx 配置","OUTPUT · nginx config"],
    ["tool.nginx-snippet.output_notes","OUTPUT · 使用说明","OUTPUT · Notes"],
    ["tool.nginx-snippet.waiting_to_generate","等待生成","Waiting to generate"],
    ["tool.nginx-snippet.note_this_tool_only_generates_config_text_it_doe","说明：本工具仅生成配置文本，不校验 nginx 语法、不加载配置。请使用 nginx -t 验证后再 reload。","Note: this tool only generates config text; it does not validate nginx syntax or load config. Run nginx -t before reload."],
    ["tool.nginx-snippet.domain_was_empty_example_com_used_as_placeholder","域名为空，已用 example.com 占位，请替换为实际域名","Domain was empty, example.com used as placeholder — replace it"],
    ["tool.nginx-snippet.ensure_nginx_process_can_read_it","，确认 nginx 进程有读取权限",", ensure nginx process can read it"],
    ["tool.nginx-snippet.static_files_live_in","静态资源放在 ","Static files live in "],
    ["tool.nginx-snippet.is_invalid_include_a_scheme_e_g_http_127_0_0_1_8","」格式错误；需含协议（如 http://127.0.0.1:8080）或 host:port，请修正后再生成","\" is invalid; include a scheme (e.g. http://127.0.0.1:8080) or host:port, then retry"],
    ["tool.nginx-snippet.empty","空","empty"],
    ["tool.nginx-snippet.upstream_address","上游地址「","Upstream address \""],
    ["tool.nginx-snippet.reachable_add_proxy_read_timeout_as_needed"," 可达；按需增加 proxy_read_timeout"," reachable; add proxy_read_timeout as needed"],
    ["tool.nginx-snippet.ensure_upstream","确认上游 ","Ensure upstream "],
    ["tool.nginx-snippet.spa_routes_fall_back_to_index_html_static_404s_a","前端路由刷新回退到 index.html；静态资源 404 也会回退，按需加 location ~* \\.(js|css)$","SPA routes fall back to index.html; static 404s also fall back — add location ~* \\.(js|css)$ if needed"],
    ["tool.nginx-snippet.put_inside_an_http_or_server_block_gzip_on_gzip_","# 放到 http 或 server 块中\ngzip on;\ngzip_vary on;\ngzip_comp_level 6;\ngzip_min_length 1024;\ngzip_types text/plain text/css application/json application/javascript application/xml image/svg+xml;","# Put inside an http or server block\ngzip on;\ngzip_vary on;\ngzip_comp_level 6;\ngzip_min_length 1024;\ngzip_types text/plain text/css application/json application/javascript application/xml image/svg+xml;"],
    ["tool.nginx-snippet.compressed_types_exclude_images_fonts_usually_al","已压缩类型不含图片/字体（通常已压缩）；按需补充","Compressed types exclude images/fonts (usually already compressed); add as needed"],
    ["tool.nginx-snippet.certificate_paths_fill_in_your_own_ssl_certifica",";\n    # 证书路径请按实际填写\n    ssl_certificate /path/to/fullchain.pem;\n    ssl_certificate_key /path/to/privkey.pem;\n    root ",";\n    # certificate paths: fill in your own\n    ssl_certificate /path/to/fullchain.pem;\n    ssl_certificate_key /path/to/privkey.pem;\n    root "],
    ["tool.nginx-snippet.https_skeleton_fill_in_real_certificate_paths_ad","HTTPS 骨架：证书路径请按实际填写；建议补充 TLS 版本与 cipher 配置","HTTPS skeleton: fill in real certificate paths; add TLS version and cipher settings"],
    ["tool.nginx-snippet.snippet_domain_empty_so_example_com_was_used_rep"," 片段；域名为空已用 example.com 占位，请替换后再用；不校验 nginx 语法"," snippet; domain empty so example.com was used — replace it; nginx syntax not validated"],
    ["tool.nginx-snippet.generated","已生成 ","Generated "],
    ["tool.nginx-snippet.config_snippet_run_nginx_t_before_loading"," 配置片段；请用 nginx -t 校验语法后再加载"," config snippet; run nginx -t before loading"],
    ["tool.nginx-snippet.generated_2","已生成 ","Generated "],
    ["tool.nginx-snippet.cleared_generate_the_config_snippet_again","已清空；请重新生成配置片段","Cleared; generate the config snippet again"]];
  const ZH_DICT = {}, EN_DICT = {};
  I18N_ENTRIES.forEach(row => { ZH_DICT[row[0]] = row[1]; EN_DICT[row[0]] = row[2]; });
  if (T.i18n && typeof T.i18n.add === 'function') {
    T.i18n.add('zh', ZH_DICT);
    T.i18n.add('en', EN_DICT);
  }

  const q = (root, sel) => root.querySelector(sel);

  // 状态行统一更新：错误文案遵循「哪里错 / 为什么 / 怎么改」
  function setStat(root, msg, cls) {
    const st = q(root, '#st');
    if (!st) return;
    st.textContent = msg;
    st.className = 'stat' + (cls ? ' ' + cls : '');
  }
  const okStat = (root, msg) => setStat(root, msg, 'ok');
  const errStat = (root, msg) => setStat(root, msg, 'err');
  const warnStat = (root, msg) => setStat(root, msg, 'warn');

  // 代码块占位：内容一律通过 textContent 写入，杜绝注入
  const fence = id => '<pre class="fence" id="' + id + '"></pre>';

  // 把 DOM 表格挂进容器（U.table 内部用 textContent 写单元格）
  function mount(container, node) {
    container.textContent = '';
    container.appendChild(node);
  }

  // 简易 YAML 序列化：支持映射 / 数组 / 标量，两空格缩进，不依赖外部库
  function yamlScalar(v) {
    if (typeof v === 'number' || typeof v === 'boolean') return String(v);
    if (v === null || v === undefined) return 'null';
    const s = String(v);
    if (/^[A-Za-z0-9_./-]+$/.test(s) && !/^(true|false|null|yes|no|on|off)$/i.test(s)) return s;
    return JSON.stringify(s);
  }
  function toYAML(v, indent) {
    const d = indent || 0, pad = ' '.repeat(d);
    if (Array.isArray(v)) {
      if (!v.length) return pad + '[]';
      return v.map(item => {
        if (item && typeof item === 'object') {
          const lines = toYAML(item, d + 2).split('\n');
          return pad + '- ' + lines[0].slice(d + 2) + '\n' + lines.slice(1).join('\n');
        }
        return pad + '- ' + yamlScalar(item);
      }).join('\n');
    }
    if (v && typeof v === 'object') {
      const keys = Object.keys(v).filter(k => {
        const x = v[k];
        return x !== undefined && x !== null && x !== '' && !(Array.isArray(x) && !x.length);
      });
      if (!keys.length) return pad + '{}';
      return keys.map(k => {
        const val = v[k];
        if (Array.isArray(val) || (val && typeof val === 'object')) return pad + k + ':\n' + toYAML(val, d + 2);
        return pad + k + ': ' + yamlScalar(val);
      }).join('\n');
    }
    return pad + yamlScalar(v);
  }

  // 按行拆分（忽略空行，保留行号）
  function linesOf(text) {
    return String(text).replace(/\r\n?/g, '\n').split('\n');
  }

  // ===================== 1. linux-perm =====================
  T.register({
    id: 'linux-perm', name: t("tool.linux-perm.name",'Linux 权限转换'), desc: t("tool.linux-perm.desc",'数字 ↔ 符号 rwx 互转，含 setuid/setgid/sticky'),
    icon: 'PM', tags: [t("tool.linux-perm.permission",'权限'), 'chmod', 'rwx', '755', 'linux', 'octal', 'permission', 'mode'], category: 'ops',
    html: U.work({
      title: t("tool.linux-perm.name_2",'Linux 权限转换'), desc: t("tool.linux-perm.uiDesc",'数字与符号权限互转，可生成 chmod 命令。仅生成文本，不在浏览器执行任何命令。'), badge: t("tool.linux-perm.local_only_never_executes",'本地运行 · 不执行'),
      bar: '<button class="btn pri" data-a="convert">' + t("tool.linux-perm.convert",'转换') + '</button>' + '<button class="btn" data-a="chmod">' + t("tool.linux-perm.generate_chmod_command",'生成 chmod 命令') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.linux-perm.copy",'复制') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.linux-perm.clear",'清空') + '</button>',
      html: '<div class="row">' + '<div class="field" style="flex:2;min-width:0">' + '<label>' + t("tool.linux-perm.permission_755_rwxr_xr_x_4755",'权限（755 / rwxr-xr-x / 4755）') + '</label>' + '<input class="inp" id="perm" value="755" spellcheck="false">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.linux-perm.target_type",'目标类型') + '</label>' + '<select class="sel" id="kind">' + '<option value="file">' + t("tool.linux-perm.file",'文件') + '</option>' + '<option value="dir">' + t("tool.linux-perm.directory",'目录') + '</option>' + '</select>' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.linux-perm.chmod_target_name",'chmod 目标名') + '</label>' + '<input class="inp" id="target" value="file">' + '</div>' + '</div>' +
        '<div class="row" style="margin-top:8px"><label class="chk"><input type="checkbox" id="su"> setuid (4)</label>' +
        '<label class="chk"><input type="checkbox" id="sg"> setgid (2)</label><label class="chk"><input type="checkbox" id="st"> sticky (1)</label></div>' +
        '<div class="hint" style="margin:8px 0">' + t("tool.linux-perm.directories_usually_755_files_usually_644_specia",'目录通常需要 755，文件通常 644；特殊位为第 4 位八进制：4=setuid / 2=setgid / 1=sticky。') + '</div>' +
        U.panes({ label: t("tool.linux-perm.output_numeric_symbolic",'OUTPUT · 数字 / 符号'), body: '<div class="pane-bd"><div id="numBox"></div><div id="symBox" style="margin-top:10px"></div><div id="permTbl" style="margin-top:10px"></div></div>' },
          { label: t("tool.linux-perm.output_chmod_command",'OUTPUT · chmod 命令'), body: '<div class="pane-bd">' + fence('chmodOut') + '</div>' }) +
        '<div class="stat" id="st">' + t("tool.linux-perm.waiting_to_convert",'等待转换') + '</div>'
    }),
    init(root) {
      const perm = q(root, '#perm'), kind = q(root, '#kind'), target = q(root, '#target');
      const su = q(root, '#su'), sg = q(root, '#sg'), st = q(root, '#st');
      const numBox = q(root, '#numBox'), symBox = q(root, '#symBox'), tblBox = q(root, '#permTbl'), out = q(root, '#chmodOut');
      let result = null;

      const tri = n => [(n & 4) ? 'r' : '-', (n & 2) ? 'w' : '-', (n & 1) ? 'x' : '-'];
      function symbolic(base, special) {
        const u = tri((base >> 6) & 7), g = tri((base >> 3) & 7), o = tri(base & 7);
        if (special & 4) u[2] = u[2] === 'x' ? 's' : 'S';
        if (special & 2) g[2] = g[2] === 'x' ? 's' : 'S';
        if (special & 1) o[2] = o[2] === 'x' ? 't' : 'T';
        return u.join('') + g.join('') + o.join('');
      }
      function syncChecks(special, baseDigits) {
        su.checked = !!(special & 4); sg.checked = !!(special & 2); st.checked = !!(special & 1);
        void baseDigits;
      }
      function parseNumeric(s) {
        if (!/^[0-7]{3,4}$/.test(s)) {
          errStat(root, s.length === 3 || s.length === 4
            ? t("tool.linux-perm.permission_digits_must_be_0_7_e_g_755_invalid_ch",'权限位只能是 0–7，例如 755；当前含非法字符，请改用 0–7 数字')
            : t("tool.linux-perm.permission_digits_must_be_0_7_enter_3_digits_e_g",'权限位只能是 0–7；请输入 3 位（如 644）或 4 位（如 4755）八进制权限'));
          return null;
        }
        let special = 0, baseStr = s;
        if (s.length === 4) { special = Number(s[0]); baseStr = s.slice(1); }
        else special = (su.checked ? 4 : 0) | (sg.checked ? 2 : 0) | (st.checked ? 1 : 0);
        const base = parseInt(baseStr, 8);
        syncChecks(special, baseStr);
        return { base: base, special: special, numeric: (special ? String(special) : '') + baseStr };
      }
      function parseSymbolic(s) {
        if (s.length !== 9 && s.length !== 10) {
          errStat(root, t("tool.linux-perm.symbolic_permission_must_be_9_chars_e_g_rwxr_xr_",'符号权限长度必须是 9 位（如 rwxr-xr-x）或 10 位含特殊位（如 rwsr-xr-x）；请检查后重试'));
          return null;
        }
        if (!/^[-rwxstST]{9,10}$/.test(s)) {
          errStat(root, t("tool.linux-perm.symbolic_permission_allows_only_r_w_x_s_s_t_t_ch",'符号权限只能包含 r / w / x / - / s / S / t / T；请检查非法字符'));
          return null;
        }
        const b = s.slice(0, 9).split('');
        const groupVal = i => {
          const seg = b.slice(i * 3, i * 3 + 3);
          return (seg[0] === 'r' ? 4 : 0) + (seg[1] === 'w' ? 2 : 0) + ((seg[2] === 'x' || seg[2] === 's' || seg[2] === 'S' || seg[2] === 't' || seg[2] === 'T') ? 1 : 0);
        };
        const base = (groupVal(0) << 6) | (groupVal(1) << 3) | groupVal(2);
        let special = 0;
        if (s.length === 10) {
          if (b[2] === 's' || b[2] === 'S') special |= 4;
          if (b[5] === 's' || b[5] === 'S') special |= 2;
          if (b[8] === 't' || b[8] === 'T') special |= 1;
        }
        syncChecks(special, '');
        const bs = [((base >> 6) & 7), ((base >> 3) & 7), (base & 7)].join('');
        return { base: base, special: special, numeric: (special ? String(special) : '') + bs };
      }
      function render() {
        result = null; out.textContent = '';
        const raw = perm.value.trim();
        if (!raw) { errStat(root, t("tool.linux-perm.permission_is_empty_enter_3_4_octal_digits_e_g_7",'权限输入为空；请填写 3/4 位八进制（如 755）或 9/10 位符号串（如 rwxr-xr-x）')); return; }
        const parsed = /^[0-9]+$/.test(raw) ? parseNumeric(raw) : parseSymbolic(raw);
        if (!parsed) return;
        result = parsed;
        const sym = symbolic(parsed.base, parsed.special);
        numBox.textContent = t("tool.linux-perm.numeric_permission",'数字权限：') + parsed.numeric;
        symBox.textContent = t("tool.linux-perm.symbolic_permission",'符号权限：') + sym;
        const rows = [
          [t("tool.linux-perm.owner_user",'所有者 user'), tri((parsed.base >> 6) & 7).join(''), String((parsed.base >> 6) & 7)],
          [t("tool.linux-perm.group",'所属组 group'), tri((parsed.base >> 3) & 7).join(''), String((parsed.base >> 3) & 7)],
          [t("tool.linux-perm.others",'其他人 other'), tri(parsed.base & 7).join(''), String(parsed.base & 7)],
          [t("tool.linux-perm.special_bits",'特殊位 special'), parsed.special ? ['setuid', 'setgid', 'sticky'].filter((n, i) => parsed.special & (4 >> i)).join(' + ') : t("tool.linux-perm.none",'无'), String(parsed.special)]
        ];
        mount(tblBox, U.table([t("tool.linux-perm.subject",'对象'), 'rwx', t("tool.linux-perm.octal",'八进制')], rows));
        out.textContent = 'chmod ' + parsed.numeric + ' ' + (target.value.trim() || (kind.value === 'dir' ? 'dir' : 'file'));
        okStat(root, t("tool.linux-perm.converted",'转换完成：') + parsed.numeric + ' ↔ ' + sym + t("tool.linux-perm.directories_usually_755_files_usually_644",'；目录通常需要 755，文件通常 644'));
      }
      function chmodOnly() {
        render();
        if (result) okStat(root, t("tool.linux-perm.generated_chmod_command",'已生成 chmod 命令：') + out.textContent + t("tool.linux-perm.copy_and_run_as_needed_this_page_never_executes",'；复制后按需执行，本页面不执行'));
      }
      [su, sg, st].forEach(c => { c.onchange = () => { if (/^[0-9]{3}$/.test(perm.value.trim())) render(); }; });
      perm.oninput = () => {
        const s = perm.value.trim();
        if (/^[0-7]{4}$/.test(s)) syncChecks(Number(s[0]), s.slice(1));
      };
      q(root, '[data-a="convert"]').onclick = render;
      q(root, '[data-a="chmod"]').onclick = chmodOnly;
      q(root, '[data-a="copy"]').onclick = () => U.copy(out.textContent);
      q(root, '[data-a="clear"]').onclick = () => {
        perm.value = ''; out.textContent = ''; result = null;
        numBox.textContent = ''; symBox.textContent = ''; tblBox.textContent = '';
        setStat(root, t("tool.linux-perm.cleared_enter_the_permission_again",'已清空；请重新输入权限'));
      };
      render();
    }
  });

  // ===================== 2. command-cheat =====================
  const COMMANDS = {
    linux: [
      ['ls', '列出目录内容', 'ls -la /tmp'], ['cd', '切换目录', 'cd /var/log'], ['pwd', '显示当前路径', 'pwd'],
      ['mkdir', '创建目录', 'mkdir -p a/b'], ['rmdir', '删除空目录', 'rmdir old'], ['touch', '创建空文件 / 更新时间', 'touch app.log'],
      ['cp', '复制文件或目录', 'cp -r src dst'], ['mv', '移动或重命名', 'mv old new'], ['rm', '删除（谨慎使用 -rf）', 'rm -rf tmp'],
      ['cat', '查看文件全文', 'cat /etc/hosts'], ['less', '分页查看', 'less app.log'], ['head', '查看前 N 行', 'head -n 20 app.log'],
      ['tail', '查看末尾 / 跟随日志', 'tail -f app.log'], ['wc', '统计行 / 词 / 字节', 'wc -l file'], ['grep', '文本搜索', 'grep -rn "err" .'],
      ['find', '按条件查找文件', 'find . -name "*.log"'], ['xargs', '把标准输出转为参数', 'find . -name "*.tmp" | xargs rm'],
      ['chmod', '修改权限', 'chmod 755 script.sh'], ['chown', '修改属主 / 属组', 'chown -R www:www /var/www'], ['df', '查看磁盘空间', 'df -h'],
      ['du', '查看目录占用', 'du -sh /var/log'], ['ps', '查看进程', 'ps -ef | grep nginx'], ['top', '实时进程与负载', 'top'],
      ['htop', '增强型进程监控', 'htop'], ['kill', '按 PID 终止进程', 'kill -9 1234'], ['pkill', '按名称终止进程', 'pkill -f nginx'],
      ['netstat', '查看网络连接（旧工具）', 'netstat -tulnp'], ['ss', '查看套接字统计', 'ss -lntp'], ['curl', '发起 HTTP 请求', 'curl -I https://example.com'],
      ['wget', '下载文件', 'wget -c URL'], ['tar', '打包压缩', 'tar -czf a.tgz dir/'], ['unzip', '解压 zip', 'unzip a.zip -d dir/'],
      ['ssh', '远程登录', 'ssh user@host'], ['scp', '远程复制文件', 'scp f user@host:/tmp/'], ['rsync', '增量同步', 'rsync -avz src/ dst/'],
      ['crontab', '管理定时任务', 'crontab -l'], ['systemctl', '管理 systemd 服务', 'systemctl restart nginx'], ['journalctl', '查看 systemd 日志', 'journalctl -u nginx -f'],
      ['env', '查看环境变量', 'env | sort'], ['export', '设置环境变量', 'export PATH=$PATH:/opt/bin'], ['ln', '创建链接', 'ln -s target link'],
      ['stat', '查看文件元数据', 'stat file'], ['awk', '按列处理文本', "awk '{print $1}' file"], ['sed', '流式文本编辑', "sed -i 's/old/new/g' file"],
      ['sort', '排序', 'sort -nr file'], ['uniq', '去重计数', 'sort file | uniq -c'], ['date', '显示 / 格式化时间', 'date +%F'],
      ['uptime', '查看运行时间与负载', 'uptime'], ['free', '查看内存', 'free -h'], ['iostat', '查看 IO 统计', 'iostat -x 1'],
      ['lsof', '列出打开的文件', 'lsof -i :8080'], ['ping', '测试连通性', 'ping -c 4 8.8.8.8'], ['traceroute', '追踪路由', 'traceroute example.com']
    ],
    git: [
      ['git init', '初始化仓库', 'git init'], ['git clone', '克隆仓库', 'git clone URL'], ['git status', '查看工作区状态', 'git status -sb'],
      ['git add', '暂存文件', 'git add .'], ['git commit', '提交暂存内容', 'git commit -m "feat: add x"'], ['git push', '推送到远端', 'git push origin main'],
      ['git pull', '拉取并合并', 'git pull --rebase'], ['git fetch', '拉取远端引用不合并', 'git fetch --all'], ['git branch', '列出 / 管理分支', 'git branch -a'],
      ['git checkout -b', '创建并切换分支', 'git checkout -b feat/x'], ['git switch', '切换分支（新语法）', 'git switch main'], ['git merge', '合并分支', 'git merge feat/x'],
      ['git rebase', '变基整理提交', 'git rebase main'], ['git log', '查看提交历史', 'git log --oneline --graph -10'], ['git diff', '查看差异', 'git diff --stat'],
      ['git stash', '暂存当前改动', 'git stash push -m "tmp"'], ['git stash pop', '恢复最近暂存', 'git stash pop'], ['git reset --soft', '回退提交保留改动', 'git reset --soft HEAD~1'],
      ['git reset --hard', '彻底回退（会丢弃改动）', 'git reset --hard HEAD~1'], ['git revert', '以新提交撤销旧提交', 'git revert HEAD'], ['git cherry-pick', '挑选提交', 'git cherry-pick abc123'],
      ['git remote', '管理远端', 'git remote -v'], ['git tag', '打标签', 'git tag v1.0.0'], ['git show', '查看提交详情', 'git show HEAD'],
      ['git blame', '逐行追溯', 'git blame file'], ['git bisect', '二分定位问题提交', 'git bisect start'], ['git clean', '清理未跟踪文件', 'git clean -fd'],
      ['git rm --cached', '停止跟踪但保留文件', 'git rm --cached file'], ['git mv', '重命名文件', 'git mv old new'], ['git config', '配置用户名', 'git config user.name "Me"'],
      ['git config email', '配置邮箱', 'git config user.email me@x.com'], ['git reflog', '查看引用变更记录', 'git reflog'], ['git gc', '清理与压缩对象', 'git gc --prune=now'],
      ['git ls-files', '列出被跟踪文件', 'git ls-files'], ['git grep', '在版本库中搜索', 'git grep "TODO"'], ['git worktree', '管理多工作树', 'git worktree add ../wt dev'],
      ['git submodule', '管理子模块', 'git submodule update --init'], ['git commit --amend', '修订最近一次提交', 'git commit --amend --no-edit'], ['git restore', '恢复工作区文件', 'git restore file'],
      ['git push -f', '强制推送（谨慎）', 'git push -f origin dev'], ['git shortlog', '按作者汇总提交', 'git shortlog -sn'], ['git archive', '导出归档', 'git archive HEAD | tar -x -C /tmp']
    ],
    docker: [
      ['docker run', '创建并启动容器', 'docker run -d -p 8080:80 --name web nginx'], ['docker ps', '列出运行中容器', 'docker ps'], ['docker ps -a', '列出全部容器', 'docker ps -a'],
      ['docker images', '列出镜像', 'docker images'], ['docker pull', '拉取镜像', 'docker pull nginx:1.25'], ['docker build', '构建镜像', 'docker build -t app:1 .'],
      ['docker stop', '停止容器', 'docker stop web'], ['docker start', '启动容器', 'docker start web'], ['docker restart', '重启容器', 'docker restart web'],
      ['docker rm', '删除容器', 'docker rm -f web'], ['docker rmi', '删除镜像', 'docker rmi old:1'], ['docker logs', '查看容器日志', 'docker logs -f web'],
      ['docker exec', '在容器内执行命令', 'docker exec -it web sh'], ['docker cp', '容器与主机互拷文件', 'docker cp web:/etc/a ./a'], ['docker inspect', '查看对象详情', 'docker inspect web'],
      ['docker stats', '实时资源占用', 'docker stats'], ['docker top', '查看容器进程', 'docker top web'], ['docker network ls', '列出网络', 'docker network ls'],
      ['docker network create', '创建网络', 'docker network create net1'], ['docker volume ls', '列出数据卷', 'docker volume ls'], ['docker volume create', '创建数据卷', 'docker volume create vol1'],
      ['docker compose up', '启动编排', 'docker compose up -d'], ['docker compose down', '停止并移除编排', 'docker compose down'], ['docker compose ps', '查看编排容器', 'docker compose ps'],
      ['docker compose logs', '查看编排日志', 'docker compose logs -f'], ['docker compose build', '构建编排镜像', 'docker compose build'], ['docker compose exec', '进入编排容器', 'docker compose exec web sh'],
      ['docker system prune', '清理无用资源（谨慎）', 'docker system prune -a'], ['docker tag', '给镜像打标签', 'docker tag app:1 reg/app:1'], ['docker push', '推送镜像', 'docker push reg/app:1'],
      ['docker login', '登录镜像仓库', 'docker login reg'], ['docker info', '查看 Docker 系统信息', 'docker info'], ['docker version', '查看版本', 'docker version'],
      ['docker port', '查看端口映射', 'docker port web'], ['docker diff', '查看容器文件变化', 'docker diff web'], ['docker commit', '从容器创建镜像', 'docker commit web snap:1'],
      ['docker save', '导出镜像为 tar', 'docker save app:1 -o app.tar'], ['docker load', '导入镜像 tar', 'docker load -i app.tar'], ['docker update', '更新容器资源限制', 'docker update --memory 512m web'],
      ['docker kill', '强制终止容器', 'docker kill web'], ['docker attach', '附着到容器终端', 'docker attach web'], ['docker wait', '等待容器停止', 'docker wait web']
    ]
  };
  T.register({
    id: 'command-cheat', name: t("tool.command-cheat.name",'命令行速查'), desc: t("tool.command-cheat.desc",'Linux / Git / Docker 命令与参数示例速查'),
    icon: 'CL', tags: [t("tool.command-cheat.command",'命令'), 'cheatsheet', t("tool.command-cheat.git_commands",'git命令'), t("tool.command-cheat.docker_commands",'docker命令'), 'linux', 'shell', 'commands', 'cheat sheet', 'git commands', 'docker commands'], category: 'ops',
    html: U.work({
      title: t("tool.command-cheat.name_2",'命令行速查'), desc: t("tool.command-cheat.uiDesc",'内置 130+ 条常用命令，关键词实时过滤。命令为静态展示，不执行且不会发送到任何服务器。'), badge: t("tool.command-cheat.local_only_never_executes",'本地运行 · 不执行'),
      bar: '<button class="btn pri" data-a="copyList">' + t("tool.command-cheat.copy_listed_commands",'复制当前列表命令') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.command-cheat.clear_search",'清空搜索') + '</button>',
      html: '<div class="row"><div class="tabs"><button class="btn" data-cat="linux">Linux</button><button class="btn" data-cat="git">Git</button><button class="btn" data-cat="docker">Docker</button></div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.command-cheat.search_command_description_example",'搜索（命令 / 说明 / 示例）') + '</label>' + '<input class="inp" id="search" ' + t("tool.command-cheat.e_g_add_log_ps",'如 add / log / ps') + '">' + '</div>' + '</div>' +
        '<div class="hint" style="margin:10px 0">' + t("tool.command-cheat.click_a_command_in_the_first_column_to_copy_stat",'点击表格第一列的命令即可复制；仅展示文本，绝不在浏览器执行命令。') + '</div>' +
        '<div id="cmdBox">' + '</div>' + '<div class="stat" id="st">' + t("tool.command-cheat.waiting_to_filter",'等待筛选') + '</div>'
    }),
    init(root) {
      const search = q(root, '#search'), box = q(root, '#cmdBox');
      let current = 'linux';
      const catBtns = Array.from(root.querySelectorAll('[data-cat]'));
      function render() {
        const kw = search.value.trim().toLowerCase();
        const rows = COMMANDS[current].filter(r => !kw || (r[0] + ' ' + r[1] + ' ' + r[2]).toLowerCase().indexOf(kw) >= 0);
        if (!rows.length) {
          box.textContent = '';
          const hint = U.dom('div', 'hint', t("tool.command-cheat.no_matching_command_try_add_log_ps_or_switch_lin",'没有匹配命令，试试 add / log / ps；或切换 Linux / Git / Docker 分类。'));
          box.appendChild(hint);
          setStat(root, t("tool.command-cheat.no_match_in_this_category_for",'当前分类下没有匹配「') + kw + t("tool.command-cheat.command_try_another_keyword_or_category",'」的命令；请换关键词或切换分类'), 'warn');
          return;
        }
        const table = U.table([t("tool.command-cheat.command_click_to_copy",'命令（点击复制）'), t("tool.command-cheat.description",'说明'), t("tool.command-cheat.example",'参数示例')], rows.map(r => [r[0], r[1], r[2]]));
        mount(box, table);
        Array.from(box.querySelectorAll('tbody tr td:first-child')).forEach(td => {
          td.title = t("tool.command-cheat.click_to_copy_this_command_static_display_not_ex",'点击复制该命令（静态展示，不执行）');
          td.style.cursor = 'pointer';
          td.onclick = () => {
            U.copy(td.textContent);
            okStat(root, t("tool.command-cheat.copied_command",'已复制命令：') + td.textContent + t("tool.command-cheat.verify_before_pasting_into_a_terminal",'；请自行核对后再粘贴到终端'));
          };
        });
        okStat(root, t("tool.command-cheat.current",'当前 ') + current + t("tool.command-cheat.category",' 分类：') + rows.length + t("tool.command-cheat.commands_total",' 条命令（共 ') + COMMANDS[current].length + t("tool.command-cheat.entries_static_display_only_never_executed",' 条）；静态展示，不执行'));
      }
      catBtns.forEach(b => {
        b.onclick = () => {
          catBtns.forEach(x => { x.className = 'btn'; });
          b.className = 'btn pri';
          current = b.getAttribute('data-cat');
          render();
        };
      });
      const first = catBtns[0]; if (first) first.className = 'btn pri';
      search.oninput = render;
      q(root, '[data-a="copyList"]').onclick = () => {
        const kw = search.value.trim().toLowerCase();
        const rows = COMMANDS[current].filter(r => !kw || (r[0] + ' ' + r[1] + ' ' + r[2]).toLowerCase().indexOf(kw) >= 0);
        if (!rows.length) { errStat(root, t("tool.command-cheat.no_commands_to_copy_adjust_the_search_term_first",'当前没有可复制的命令；请先调整搜索词')); return; }
        U.copy(rows.map(r => r[0]).join('\n'));
        okStat(root, t("tool.command-cheat.copied",'已复制 ') + rows.length + t("tool.command-cheat.command_texts_copy_only_never_executed",' 条命令文本；仅复制，不执行'));
      };
      q(root, '[data-a="clear"]').onclick = () => { search.value = ''; render(); setStat(root, t("tool.command-cheat.search_cleared",'搜索已清空')); };
      render();
    }
  });

  // ===================== 3. docker-compose-gen =====================
  T.register({
    id: 'docker-compose-gen', name: t("tool.docker-compose-gen.name",'Docker Compose 片段生成'), desc: t("tool.docker-compose-gen.desc",'表单生成 compose YAML 与等价 docker run'),
    icon: 'DC', tags: ['docker', 'compose', 'docker compose', t("tool.docker-compose-gen.container",'容器'), 'container', 'yaml'], category: 'ops',
    html: U.work({
      title: t("tool.docker-compose-gen.name_2",'Docker Compose 片段生成'), desc: t("tool.docker-compose-gen.uiDesc",'由表单生成 compose YAML 与等价 docker run 命令。仅生成文本，不在浏览器执行任何命令。'), badge: t("tool.docker-compose-gen.local_only_never_executes",'本地运行 · 不执行'),
      bar: '<button class="btn pri" data-a="genYaml">' + t("tool.docker-compose-gen.generate_compose",'生成 Compose') + '</button>' + '<button class="btn" data-a="genRun">' + t("tool.docker-compose-gen.generate_docker_run",'生成 docker run') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.docker-compose-gen.copy",'复制') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.docker-compose-gen.clear",'清空') + '</button>',
      html: '<div class="row">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.docker-compose-gen.service_name",'服务名') + '</label>' + '<input class="inp" id="svc" value="web">' + '</div>' +
        '<div class="field" style="flex:2;min-width:0">' + '<label>' + t("tool.docker-compose-gen.image_with_tag",'镜像（含 tag）') + '</label>' + '<input class="inp" id="img" value="nginx:1.25">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0"><label>restart</label><select class="sel" id="restart"><option value="unless-stopped">unless-stopped</option><option value="always">always</option><option value="on-failure">on-failure</option><option value="no">no</option></select></div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.docker-compose-gen.network_optional",'网络（可空）') + '</label>' + '<input class="inp" id="net" value="">' + '</div>' + '</div>' +
        '<div class="row" style="margin-top:8px">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.docker-compose-gen.port_mappings_one_host_container_per_line",'端口映射（每行 宿主:容器）') + '</label>' + '<textarea class="ta" id="ports" rows="3" spellcheck="false">' + '8080:80' + '</textarea>' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.docker-compose-gen.environment_variables_one_k_v_per_line",'环境变量（每行 K=V）') + '</label>' + '<textarea class="ta" id="envs" rows="3" spellcheck="false">' + 'TZ=Asia/Shanghai' + '</textarea>' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.docker-compose-gen.volume_mappings_one_host_container_per_line",'卷映射（每行 宿主:容器）') + '</label>' + '<textarea class="ta" id="vols" rows="3" spellcheck="false">' + '</textarea>' + '</div>' + '</div>' +
        '<div class="field" style="margin-top:8px">' + '<label>' + t("tool.docker-compose-gen.existing_compose_yaml_paste_or_import_from_schem",'已有 Compose YAML（可粘贴，或从 schema-convert 带入）') + '</label>' + '<textarea class="ta" id="yamlIn" rows="3" spellcheck="false" ' + t("tool.docker-compose-gen.optional_when_filled_generate_compose_uses_this_",'可留空；填写后『生成 Compose』将采用此文本') + '">' + '</textarea>' + '</div>' +
        U.panes({ label: 'OUTPUT · docker-compose.yml', actions: '<button class="mini" data-a="copyYaml">' + t("tool.docker-compose-gen.copy_2",'复制') + '</button>', body: '<div class="pane-bd">' + fence('yamlOut') + '</div>' },
          { label: 'OUTPUT · docker run', actions: '<button class="mini" data-a="copyRun">' + t("tool.docker-compose-gen.copy_3",'复制') + '</button>', body: '<div class="pane-bd">' + fence('runOut') + '</div>' }) +
        '<div class="stat" id="st">' + t("tool.docker-compose-gen.waiting_to_generate",'等待生成') + '</div>'
    }),
    init(root) {
      const svc = q(root, '#svc'), img = q(root, '#img'), restart = q(root, '#restart'), net = q(root, '#net');
      const ports = q(root, '#ports'), envs = q(root, '#envs'), vols = q(root, '#vols'), yamlIn = q(root, '#yamlIn');
      const yamlOut = q(root, '#yamlOut'), runOut = q(root, '#runOut');
      let lastTarget = 'yaml';

      function nonEmptyLines(ta) { return linesOf(ta.value).map(s => s.trim()).filter(Boolean); }
      function validate() {
        if (!svc.value.trim()) { errStat(root, t("tool.docker-compose-gen.service_name_is_empty_enter_one_e_g_web_before_g",'服务名为空；请填写服务名（如 web）后再生成')); svc.focus(); return false; }
        if (!/^[A-Za-z0-9_-]+$/.test(svc.value.trim())) { errStat(root, t("tool.docker-compose-gen.service_name_has_invalid_characters_use_letters_",'服务名含非法字符；只能用字母、数字、下划线与连字符')); svc.focus(); return false; }
        if (!img.value.trim()) { errStat(root, t("tool.docker-compose-gen.image_is_empty_enter_one_e_g_nginx_1_25_before_g",'镜像为空；请填写镜像（如 nginx:1.25）后再生成')); img.focus(); return false; }
        const ps = nonEmptyLines(ports);
        for (let i = 0; i < ps.length; i++) {
          if (!/^\d+:\d+$/.test(ps[i])) {
            errStat(root, t("tool.docker-compose-gen.line",'第 ') + (i + 1) + t("tool.docker-compose-gen.port",' 行端口「') + ps[i] + t("tool.docker-compose-gen.is_invalid_use_hostport_containerport_e_g_8080_8",'」格式错误；应为 宿主端口:容器端口（如 8080:80）'));
            ports.focus(); return false;
          }
        }
        return true;
      }
      function buildObject() {
        const service = {
          image: img.value.trim(), container_name: svc.value.trim(), restart: restart.value,
          ports: nonEmptyLines(ports), environment: nonEmptyLines(envs), volumes: nonEmptyLines(vols)
        };
        if (net.value.trim()) service.networks = [net.value.trim()];
        const obj = { version: '3.8', services: {} };
        obj.services[svc.value.trim()] = service;
        if (net.value.trim()) obj.networks = {};
        if (net.value.trim()) obj.networks[net.value.trim()] = {};
        return obj;
      }
      function genYaml() {
        if (yamlIn.value.trim()) {
          yamlOut.textContent = yamlIn.value.trim();
          warnStat(root, t("tool.docker-compose-gen.imported_yaml_used_as_output_review_it_clear_the",'已采用导入的 YAML 作为输出 → 请核对内容；如需按表单重建，请清空 YAML 输入框后再生成'));
          return;
        }
        if (!validate()) return;
        yamlOut.textContent = toYAML(buildObject(), 0);
        const image = img.value.trim();
        if (/(^|:)latest$/.test(image) || image.indexOf(':') < 0) warnStat(root, t("tool.docker-compose-gen.image_tag_is_latest_or_unspecified_pin_a_version",'镜像 tag 为 latest（或未指定）；生产环境建议固定版本，避免不可复现'));
        else okStat(root, t("tool.docker-compose-gen.compose_yaml_generated_verify_ports_and_volumes_",'已生成 Compose YAML；请核对端口与卷映射，再保存为 docker-compose.yml'));
      }
      function genRun() {
        const ps = nonEmptyLines(ports), es = nonEmptyLines(envs), vs = nonEmptyLines(vols);
        if (yamlIn.value.trim() && (!img.value.trim() || !svc.value.trim())) {
          const pick = re => { const m = yamlIn.value.match(re); return m ? m[1].trim().replace(/^["']|["']$/g, '') : ''; };
          img.value = pick(/^\s*image:\s*(.+)$/m);
          svc.value = pick(/^\s*container_name:\s*(.+)$/m) || pick(/^\s{2}([A-Za-z0-9_-]+):\s*$/m);
        }
        if (!validate()) return;
        const parts = ['docker run -d', '--name ' + svc.value.trim(), '--restart ' + restart.value];
        ps.forEach(p => parts.push('-p ' + p));
        es.forEach(e => parts.push('-e ' + e));
        vs.forEach(v => parts.push('-v ' + v));
        if (net.value.trim()) parts.push('--network ' + net.value.trim());
        parts.push(img.value.trim());
        runOut.textContent = parts.join(' \\\n  ');
        okStat(root, t("tool.docker-compose-gen.equivalent_docker_run_generated_text_only_never_",'已生成等价 docker run 命令；仅生成文本，不在浏览器执行'));
      }
      // 首屏先用表单生成一份可复制结果；随后若带来 handoff，以交接提示为准
      genYaml();
      // handoff：schema-convert 的 YAML 输出带入
      const h = T.takeHandoff('docker-compose-gen');
      if (h && h.payload && h.payload.yaml) {
        yamlIn.value = String(h.payload.yaml);
        warnStat(root, t("tool.docker-compose-gen.yaml_imported_from_schema_convert_review_then_ge",'已从 schema-convert 带入 YAML → 请核对后生成；也可清空 YAML 输入框改用表单生成'));
      }
      q(root, '[data-a="genYaml"]').onclick = genYaml;
      q(root, '[data-a="genRun"]').onclick = genRun;
      q(root, '[data-a="copy"]').onclick = () => U.copy(lastTarget === 'yaml' ? yamlOut.textContent : runOut.textContent);
      q(root, '[data-a="copyYaml"]').onclick = () => { lastTarget = 'yaml'; U.copy(yamlOut.textContent); };
      q(root, '[data-a="copyRun"]').onclick = () => { lastTarget = 'run'; U.copy(runOut.textContent); };
      q(root, '[data-a="clear"]').onclick = () => {
        yamlOut.textContent = ''; runOut.textContent = ''; yamlIn.value = '';
        setStat(root, t("tool.docker-compose-gen.output_and_imported_yaml_cleared_form_fields_kep",'已清空输出与导入 YAML；表单字段保留以便修改'));
      };
    }
  });

  // ===================== 4. db-pool =====================
  T.register({
    id: 'db-pool', name: t("tool.db-pool.name",'连接池参数估算'), desc: t("tool.db-pool.desc",'MySQL / PostgreSQL 连接池大小与超时经验估算'),
    icon: 'DP', tags: [t("tool.db-pool.connection_pool",'连接池'), 'pool', t("tool.db-pool.db_parameters",'数据库参数'), 'mysql', 'pgsql', 'pool_size', 'pool size', 'database pool'], category: 'ops',
    html: U.work({
      title: t("tool.db-pool.name_2",'连接池参数估算'), desc: t("tool.db-pool.uiDesc",'按 Little’s Law 估算 pool_size，并受实例内存上限约束。结果为经验估算，需压测校准。'), badge: t("tool.db-pool.local_only_heuristic_estimate",'本地运行 · 经验估算'),
      bar: '<button class="btn pri" data-a="run">' + t("tool.db-pool.estimate",'估算') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.db-pool.copy_advice",'复制建议') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.db-pool.clear",'清空') + '</button>',
      html: '<div class="row">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.db-pool.database",'数据库') + '</label>' + '<select class="sel" id="db">' + '<option value="mysql">' + 'MySQL' + '</option>' + '<option value="pg">' + 'PostgreSQL' + '</option>' + '</select>' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.db-pool.peak_qps",'最大 QPS') + '</label>' + '<input class="inp" id="qps" type="number" value="1000" min="1">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.db-pool.average_query_latency_ms",'平均查询耗时 (ms)') + '</label>' + '<input class="inp" id="lat" type="number" value="20" min="1">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.db-pool.instance_memory_gb",'实例内存 (GB)') + '</label>' + '<input class="inp" id="mem" type="number" value="8" min="1">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.db-pool.est_memory_per_connection_mb",'单连接估算内存 (MB)') + '</label>' + '<input class="inp" id="per" type="number" value="10" min="1">' + '</div>' + '</div>' +
        '<div class="hint" style="margin:10px 0">' + t("tool.db-pool.formula_concurrency_qps_latency_s_pool_size_ceil",'公式：并发 ≈ QPS × 耗时(s)；pool_size ≈ ceil(并发 × 1.2)，再与 内存MB×0.3 / 单连接MB 取较小值。') + '</div>' +
        '<div id="poolTbl"></div><div style="margin-top:10px">' + fence('poolTip') + '</div>' +
        '<div class="stat" id="st">' + t("tool.db-pool.waiting_to_estimate",'等待估算') + '</div>'
    }),
    init(root) {
      const fields = { qps: q(root, '#qps'), lat: q(root, '#lat'), mem: q(root, '#mem'), per: q(root, '#per') };
      const tblBox = q(root, '#poolTbl'), tip = q(root, '#poolTip');
      let advice = '';
      function num(el, label) {
        const v = Number(el.value);
        if (!el.value.trim() || !isFinite(v) || v <= 0) {
          errStat(root, label + t("tool.db-pool.invalid_must_be_a_number_0_fix_it_and_click_esti",'填写无效（需 > 0 的数字）；请修正后重新点『估算』')); el.focus(); return null;
        }
        return v;
      }
      function run() {
        const qps = num(fields.qps, t("tool.db-pool.peak_qps_2",'最大 QPS')); if (qps === null) return;
        const lat = num(fields.lat, t("tool.db-pool.average_query_latency",'平均查询耗时')); if (lat === null) return;
        const mem = num(fields.mem, t("tool.db-pool.instance_memory",'实例内存')); if (mem === null) return;
        const per = num(fields.per, t("tool.db-pool.est_memory_per_connection",'单连接估算内存')); if (per === null) return;
        if (qps > 1e6) warnStat(root, t("tool.db-pool.peak_qps_exceeds_1e6_check_the_unit_e_g_daily_re",'最大 QPS 超过 1e6；请确认单位是否填错（例如误把每天请求数当成每秒）'), 'warn');
        const concurrency = qps * lat / 1000;
        const byLittle = Math.ceil(concurrency * 1.2);
        const byMem = Math.floor(mem * 1024 * 0.3 / per);
        const pool = Math.max(1, Math.min(byLittle, byMem));
        const waitMs = Math.max(100, Math.ceil(lat * 2));
        const idle = Math.max(2, Math.ceil(pool * 0.25));
        const life = q(root, '#db').value === 'mysql' ? 3600 : 1800;
        const rows = [
          [t("tool.db-pool.pool_size_suggested",'pool_size（建议）'), String(pool), t("tool.db-pool.min_little_s_law_value",'min(Little’s Law 值 ') + byLittle + t("tool.db-pool.memory_limit",', 内存上限 ') + byMem + ')'],
          [t("tool.db-pool.connection_wait_timeout",'连接等待超时'), waitMs + ' ms', t("tool.db-pool.about_2_average_latency_at_least_100ms",'约为平均耗时的 2 倍，至少 100ms')],
          [t("tool.db-pool.minimum_idle_connections",'最小空闲连接 idle'), String(idle), t("tool.db-pool.about_25_of_pool_size",'约 pool_size 的 25%')],
          [t("tool.db-pool.max_connection_lifetime",'连接最大生命周期'), life + ' s', t("tool.db-pool.recycle_periodically_to_avoid_long_lived_connect",'定期回收，避免长连接状态漂移')]
        ];
        mount(tblBox, U.table([t("tool.db-pool.parameter",'参数'), t("tool.db-pool.suggested_value",'建议值'), t("tool.db-pool.description",'说明')], rows));
        const formula = t("tool.db-pool.concurrency",'并发 ≈ ') + qps + ' × (' + lat + '/1000) = ' + concurrency.toFixed(2) +
          '\npool_size ≈ ceil(' + concurrency.toFixed(2) + ' × 1.2) = ' + byLittle +
          t("tool.db-pool.memory_limit_floor",'\n内存上限 = floor(') + mem + 'GB × 1024 × 0.3 / ' + per + 'MB) = ' + byMem +
          t("tool.db-pool.final_suggested_pool_size",'\n最终建议 pool_size = ') + pool +
          t("tool.db-pool.heuristic_estimate_calibrate_with_load_tests_use",'\n\n经验估算，需压测校准：以上为启发式估算，请以真实压测的 QPS / P99 延迟 / 连接等待队列为准。');
        tip.textContent = formula;
        advice = '[' + q(root, '#db').value + '] pool_size=' + pool + ', wait=' + waitMs + 'ms, idle=' + idle + ', lifetime=' + life + 's\n' + formula;
        okStat(root, t("tool.db-pool.estimated_pool_size",'估算完成：pool_size=') + pool + t("tool.db-pool.heuristic_estimate_calibrate_with_load_tests",'；经验估算，需压测校准') + (qps > 1e6 ? t("tool.db-pool.please_reconfirm_qps_unit",'（QPS 单位请再确认）') : ''));
      }
      q(root, '[data-a="run"]').onclick = run;
      q(root, '[data-a="copy"]').onclick = () => U.copy(advice || tip.textContent);
      q(root, '[data-a="clear"]').onclick = () => { tblBox.textContent = ''; tip.textContent = ''; advice = ''; setStat(root, t("tool.db-pool.estimate_cleared_fix_inputs_and_estimate_again",'已清空估算结果；请修正输入后重新估算')); };
      run();
    }
  });

  // ===================== 5. redis-key =====================
  T.register({
    id: 'redis-key', name: t("tool.redis-key.name",'Redis Key 命名与 TTL 速查'), desc: t("tool.redis-key.desc",'生成规范 key 示例、TTL 经验建议与避坑清单'),
    icon: 'RK', tags: ['redis', 'key', 'ttl', t("tool.redis-key.cache",'缓存'), t("tool.redis-key.naming_style",'命名规范'), 'redis key', 'cache'], category: 'ops',
    html: U.work({
      title: t("tool.redis-key.name_2",'Redis Key 命名与 TTL 速查'), desc: t("tool.redis-key.uiDesc",'按 {biz}:{obj}:{id} 生成规范 key，附 TTL 经验值与风险提示。仅生成文本，不连接 Redis。'), badge: t("tool.redis-key.local_only_offline",'本地运行 · 不联网'),
      bar: '<button class="btn pri" data-a="genKey">' + t("tool.redis-key.generate_key_samples",'生成 Key 示例') + '</button>' + '<button class="btn" data-a="genTtl">' + t("tool.redis-key.generate_ttl_advice",'生成 TTL 建议') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.redis-key.copy",'复制') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.redis-key.clear",'清空') + '</button>',
      html: '<div class="row">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.redis-key.business_name_biz",'业务名 biz') + '</label>' + '<input class="inp" id="biz" value="order">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.redis-key.object_name_obj",'对象名 obj') + '</label>' + '<input class="inp" id="obj" value="detail">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.redis-key.id_optional",'ID（可空）') + '</label>' + '<input class="inp" id="rid" value="12345">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.redis-key.naming_style_2",'命名规范') + '</label>' + '<select class="sel" id="style">' + '<option value="colon">' + 'colon :' + '</option>' + '<option value="dot">' + 'dot .' + '</option>' + '<option value="mixed">' + 'mixed : / .' + '</option>' + '</select>' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.redis-key.data_type",'数据类型') + '</label>' + '<select class="sel" id="dtype">' + '<option>' + 'String' + '</option>' + '<option>' + 'Hash' + '</option>' + '<option>' + 'Set' + '</option>' + '<option>' + 'ZSet' + '</option>' + '</select>' + '</div>' + '</div>' +
        U.panes({ label: t("tool.redis-key.output_key_samples",'OUTPUT · Key 示例'), actions: '<button class="mini" data-a="copyKeys">' + t("tool.redis-key.copy_2",'复制') + '</button>', body: '<div class="pane-bd"><div id="keyBox"></div></div>' },
          { label: t("tool.redis-key.output_ttl_risks",'OUTPUT · TTL / 风险'), actions: '<button class="mini" data-a="copyTtl">' + t("tool.redis-key.copy_3",'复制') + '</button>', body: '<div class="pane-bd"><div id="ttlBox"></div><div id="riskBox" style="margin-top:10px"></div></div>' }) +
        '<div class="stat" id="st">' + t("tool.redis-key.waiting_to_generate",'等待生成') + '</div>'
    }),
    init(root) {
      const biz = q(root, '#biz'), obj = q(root, '#obj'), rid = q(root, '#rid');
      const style = q(root, '#style'), dtype = q(root, '#dtype');
      const keyBox = q(root, '#keyBox'), ttlBox = q(root, '#ttlBox'), riskBox = q(root, '#riskBox');
      let keysText = '', ttlText = '';
      const clean = s => String(s).trim().replace(/[\s:]+/g, '-');
      function genKey() {
        const b = clean(biz.value), o = clean(obj.value);
        if (!b || !o) { errStat(root, t("tool.redis-key.business_and_object_names_cannot_be_empty_fill_t",'业务名与对象名不能为空；请填写后再生成 key')); (!b ? biz : obj).focus(); return; }
        const notes = [];
        if (b !== biz.value.trim() || o !== obj.value.trim()) notes.push(t("tool.redis-key.spaces_colons_replaced_with",'空格/冒号已替换为 -'));
        const id = rid.value.trim() || '{id}';
        if (!rid.value.trim()) notes.push(t("tool.redis-key.id_empty_pattern_id_generated_not_a_concrete_val",'ID 为空，已生成模式串 {id}（不是具体值）'));
        const sep = style.value === 'dot' ? '.' : ':';
        const base = style.value === 'mixed' ? b + ':' + o + '.' + id : b + sep + o + sep + id;
        const rows = [
          [t("tool.redis-key.main_object_key",'主对象 key'), base, dtype.value],
          [t("tool.redis-key.detail_cache",'详情缓存'), base + ':info', 'String'],
          [t("tool.redis-key.related_id_list",'关联 ID 列表'), base + ':ids', 'Set'],
          [t("tool.redis-key.distributed_lock",'分布式锁'), base + ':lock', 'String + SET NX'],
          [t("tool.redis-key.counter",'计数'), base + ':count', 'String']
        ];
        mount(keyBox, U.table([t("tool.redis-key.usage",'用途'), t("tool.redis-key.key_sample",'Key 示例'), t("tool.redis-key.suggested_type",'建议类型')], rows));
        keysText = rows.map(r => r[1]).join('\n');
        okStat(root, t("tool.redis-key.generated",'已生成 ') + rows.length + t("tool.redis-key.key_example_s",' 个 key 示例') + (notes.length ? '；' + notes.join('；') : '') + t("tool.redis-key.ttl_values_are_heuristic",'；TTL 均为经验值'));
      }
      function genTtl() {
        const rows = [
          [t("tool.redis-key.cached_data",'缓存数据'), '300 – 3600 s', t("tool.redis-key.heuristic_tune_to_update_frequency_and_acceptabl",'经验值：按更新频率与可接受脏读时间调整')],
          [t("tool.redis-key.session",'会话 session'), '1800 s', t("tool.redis-key.heuristic_expire_after_30_minutes_idle",'经验值：30 分钟无操作过期')],
          [t("tool.redis-key.idempotency_key",'幂等键'), '86400 s', t("tool.redis-key.heuristic_cover_the_business_retry_window_usuall",'经验值：覆盖业务重试窗口（通常为 24 小时）')],
          [t("tool.redis-key.distributed_lock_2",'分布式锁'), '30 s', t("tool.redis-key.heuristic_must_exceed_the_longest_business_execu",'经验值：需大于最长业务执行时间')]
        ];
        mount(ttlBox, U.table([t("tool.redis-key.scenario",'场景'), t("tool.redis-key.ttl_advice",'TTL 建议'), t("tool.redis-key.description",'说明')], rows));
        const risk = U.table([t("tool.redis-key.risk",'风险'), t("tool.redis-key.mitigation",'规避建议')], [
          [t("tool.redis-key.big_key_single_key_too_large",'大 key（单 key 过大）'), t("tool.redis-key.split_into_hash_fields_or_shards_to_avoid_readin",'拆分为 Hash 字段或分片，避免一次性读取超大 value')],
          [t("tool.redis-key.hot_key_concentrated_access",'热 key（访问集中）'), t("tool.redis-key.local_cache_randomized_expiry_to_avoid_simultane",'本地缓存 + 随机过期时间，避免同一时刻集体失效')],
          [t("tool.redis-key.no_ttl_never_expires",'无 TTL（永不过期）'), t("tool.redis-key.set_expire_explicitly_cache_keys_should_not_live",'显式设置 expire；缓存类 key 不应永久保留')],
          [t("tool.redis-key.cache_avalanche",'缓存雪崩'), t("tool.redis-key.jitter_ttl_to_avoid_bulk_simultaneous_expiry",'TTL 加随机抖动，避免批量同时过期')]
        ]);
        mount(riskBox, risk);
        ttlText = rows.map(r => r[0] + ': ' + r[1] + '（' + r[2] + '）').join('\n') + t("tool.redis-key.risks_split_big_keys_local_cache_for_hot_keys_al",'\n\n风险提示：大 key 拆分 / 热 key 本地缓存 / 所有缓存必须设 TTL / TTL 加随机抖动。');
        okStat(root, t("tool.redis-key.ttl_advice_generated_values_are_heuristic_tune_t",'TTL 建议已生成；以上数值均为经验值，请按业务 SLA 调整'));
      }
      q(root, '[data-a="genKey"]').onclick = genKey;
      q(root, '[data-a="genTtl"]').onclick = genTtl;
      q(root, '[data-a="copy"]').onclick = () => U.copy(ttlText || keysText);
      q(root, '[data-a="copyKeys"]').onclick = () => U.copy(keysText);
      q(root, '[data-a="copyTtl"]').onclick = () => U.copy(ttlText);
      q(root, '[data-a="clear"]').onclick = () => { keyBox.textContent = ''; ttlBox.textContent = ''; riskBox.textContent = ''; keysText = ''; ttlText = ''; setStat(root, t("tool.redis-key.cleared_generate_again",'已清空；请重新生成')); };
      genKey(); genTtl();
    }
  });

  // ===================== 6. mq-message =====================
  function jsonColumnError(text, e) {
    const m = /position (\d+)/.exec(e && e.message ? e.message : '');
    let line = 1, col = 1;
    if (m) {
      const pos = Math.min(Number(m[1]), text.length);
      const before = text.slice(0, pos);
      line = before.split('\n').length;
      col = pos - before.lastIndexOf('\n');
    }
    return t("tool.redis-key.line",'第 ') + col + t("tool.redis-key.column_failed_to_parse_line",' 列解析失败（第 ') + line + t("tool.redis-key.check_quotes_commas",' 行），请检查引号/逗号：') + (e && e.message ? e.message : t("tool.redis-key.invalid_json",'JSON 无效'));
  }
  function prettyXml(text) {
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Error(t("tool.redis-key.xml_parse_failed_check_tag_closure_and_attribute",'XML 解析失败：请检查标签闭合与属性引号'));
    const root = doc.documentElement;
    if (!root) throw new Error(t("tool.redis-key.xml_parse_failed_no_root_element",'XML 解析失败：未找到根节点'));
    const pad = n => '  '.repeat(n);
    function walk(node, level) {
      if (node.nodeType === 3) { const t = node.textContent.trim(); return t ? pad(level) + t : ''; }
      if (node.nodeType !== 1) return '';
      const attrs = Array.from(node.attributes).map(a => ' ' + a.name + '="' + a.value + '"').join('');
      const kids = Array.from(node.childNodes).map(c => walk(c, level + 1)).filter(Boolean);
      if (!kids.length) return pad(level) + '<' + node.nodeName + attrs + '/>';
      const onlyText = Array.from(node.childNodes).every(c => c.nodeType === 3 || c.nodeType === 8);
      if (onlyText) return pad(level) + '<' + node.nodeName + attrs + '>' + node.textContent.trim() + '</' + node.nodeName + '>';
      return pad(level) + '<' + node.nodeName + attrs + '>\n' + kids.join('\n') + '\n' + pad(level) + '</' + node.nodeName + '>';
    }
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + walk(root, 0);
  }
  T.register({
    id: 'mq-message', name: t("tool.ops.name",'MQ 消息体格式化'), desc: t("tool.ops.desc",'JSON / XML / 纯文本消息体格式化与幂等键示例'),
    icon: 'MQ', tags: ['mq', t("tool.ops.message_body",'消息体'), 'kafka', 'rabbitmq', t("tool.ops.idempotency_key",'幂等键'), 'json', 'message', 'amqp'], category: 'ops',
    html: U.work({
      title: t("tool.ops.name_2",'MQ 消息体格式化'), desc: t("tool.ops.uiDesc",'整理消息体、生成幂等键示例与消费伪代码。仅在本地解析文本，不连接任何消息队列。'), badge: t("tool.ops.local_only_offline",'本地运行 · 不联网'),
      bar: '<button class="btn pri" data-a="format">' + t("tool.ops.format",'格式化') + '</button>' + '<button class="btn" data-a="check">' + t("tool.ops.check",'校验') + '</button>' + '<button class="btn" data-a="consume">' + t("tool.ops.generate_consumer_sample",'生成消费示例') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.ops.copy",'复制') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.ops.clear",'清空') + '</button>',
      html: '<div class="row">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.ops.message_format",'消息格式') + '</label>' + '<select class="sel" id="fmt">' + '<option>' + 'JSON' + '</option>' + '<option>' + 'XML' + '</option>' + '<option>' + t("tool.ops.plain_text",'纯文本') + '</option>' + '</select>' + '</div>' +
        '<label class="chk" style="align-self:flex-end">' + '<input type="checkbox" id="idem" checked>' + t("tool.ops.include_idempotency_key_sample",' 追加幂等键示例') + '</label>' + '</div>' +
        '<div class="field" style="margin-top:8px">' + '<label>' + t("tool.ops.message_body_max_200kb",'消息体（上限 200KB）') + '</label>' + '<textarea class="ta" id="body" rows="7" spellcheck="false">' + '{"event":"order.created","orderId":"A1001","amount":128.50,"currency":"CNY"}' + '</textarea>' + '</div>' +
        U.panes({ label: t("tool.ops.output_formatted_fields",'OUTPUT · 格式化结果 / 字段'), actions: '<button class="mini" data-a="copyFmt">' + t("tool.ops.copy_2",'复制') + '</button>', body: '<div class="pane-bd">' + fence('fmtOut') + '<div id="fieldBox" style="margin-top:10px"></div></div>' },
          { label: t("tool.ops.output_idempotency_consumer",'OUTPUT · 幂等键 / 消费伪代码'), actions: '<button class="mini" data-a="copyCode">' + t("tool.ops.copy_3",'复制') + '</button>', body: '<div class="pane-bd">' + fence('idemOut') + fence('codeOut') + '</div>' }) +
        '<div class="stat" id="st">' + t("tool.ops.waiting_to_format",'等待格式化') + '</div>'
    }),
    init(root) {
      const body = q(root, '#body'), fmt = q(root, '#fmt'), idem = q(root, '#idem');
      const fmtOut = q(root, '#fmtOut'), fieldBox = q(root, '#fieldBox'), idemOut = q(root, '#idemOut'), codeOut = q(root, '#codeOut');
      let formatted = '';
      function format() {
        const raw = body.value;
        if (!raw.trim()) { errStat(root, t("tool.ops.message_body_is_empty_paste_content_before_forma",'消息体为空；请粘贴消息内容后再格式化')); body.focus(); return; }
        if (raw.length > 200 * 1024) { errStat(root, t("tool.ops.message_body_exceeds_200kb_current",'消息体超过 200KB 上限（当前 ') + (raw.length / 1024).toFixed(1) + t("tool.ops.kb_truncate_or_split_and_retry",'KB）；请截断或拆分后重试')); body.focus(); return; }
        const kind = fmt.value;
        try {
          if (kind === 'JSON') {
            const obj = JSON.parse(raw);
            formatted = JSON.stringify(obj, null, 2);
            const rows = Object.keys(obj && typeof obj === 'object' && !Array.isArray(obj) ? obj : { body: obj }).slice(0, 30).map(k => {
              const v = obj[k];
              return [k, Array.isArray(v) ? 'array' : (v === null ? 'null' : typeof v), typeof v === 'string' ? v.slice(0, 60) : JSON.stringify(v).slice(0, 60)];
            });
            mount(fieldBox, U.table([t("tool.ops.field",'字段'), t("tool.ops.type",'类型'), t("tool.ops.sample_value_truncated",'示例值（截断）')], rows));
          } else if (kind === 'XML') {
            formatted = prettyXml(raw);
            mount(fieldBox, U.table([t("tool.ops.description",'说明'), t("tool.ops.content",'内容')], [[t("tool.ops.root_node",'根节点'), (formatted.match(/<([^\s/>]+)/) || [])[1] || t("tool.ops.unknown",'未知')], [t("tool.ops.parse_status",'解析状态'), t("tool.ops.validated_by_domparser",'已通过 DOMParser 校验')]]));
          } else {
            formatted = linesOf(raw).map(s => s.replace(/\s+$/, '')).join('\n');
            mount(fieldBox, U.table([t("tool.ops.statistic",'统计'), t("tool.ops.value",'值')], [[t("tool.ops.lines",'行数'), String(linesOf(raw).length)], [t("tool.ops.characters",'字符数'), String(raw.length)], [t("tool.ops.processing",'处理'), t("tool.ops.line_endings_normalized_only_no_semantic_parsing",'仅换行规整，不做语义解析')]]));
          }
          fmtOut.textContent = formatted;
          codeOut.textContent = t("tool.ops.consumer_pseudocode_template_never_executed_in_b",'// 消费伪代码（模板，不在浏览器执行）\n') +
            'function consume(raw) {\n' +
            t("tool.ops.const_msg_parse_raw_1_parse_by",'  const msg = parse(raw);                       // 1. 按 ') + kind + t("tool.ops.message_body_2",' 解析消息体\n') +
            "  const key = msg.headers?.['X-Idempotency-Key'] || msg.idempotencyKey;\n" +
            t("tool.ops.if_key_return_nack_missing_idempotency_key_2_val",'  if (!key) return nack("缺少幂等键");          // 2. 校验幂等键\n') +
            t("tool.ops.if_await_store_exists_key_return_ack_already_con",'  if (await store.exists(key)) return ack();     //    已消费则直接确认\n') +
            t("tool.ops.await_handlebusiness_msg_body_msg_3_business_han",'  await handleBusiness(msg.body || msg);        // 3. 业务处理\n') +
            t("tool.ops.await_store_set_key_1_ttl_4_store_idempotency_ke",'  await store.set(key, 1, TTL);                  // 4. 记录幂等键\n') +
            '  return ack();\n' +
            '}';
          idemOut.textContent = idem.checked
            ? t("tool.ops.idempotency_key_sample_business_domain_entity_id",'// 幂等键示例（经验做法：业务域 + 实体 ID + 事件类型 + 时间戳/哈希）\n') +
              'X-Idempotency-Key: order:A1001:order.created:20261209\n' +
              'X-Msg-Id: ' + (kind === 'JSON' ? t("tool.ops.see_msg_idempotencykey",'见 msg.idempotencyKey') : t("tool.ops.custom_unique_id",'自定义唯一 ID')) + '\n' +
              t("tool.ops.idempotency_key_ttl_86400s_heuristic_must_cover_",'// 幂等键 TTL 建议 86400s（经验值），需覆盖最大重试窗口')
            : t("tool.ops.include_idempotency_key_sample_is_unchecked",'// 未勾选「追加幂等键示例」');
          okStat(root, kind + t("tool.ops.message_formatted_field_table_shows_first_30_ite",' 消息格式化完成；字段表仅展示前 30 项，消费代码为模板不执行'));
        } catch (e) {
          errStat(root, kind === 'JSON' ? jsonColumnError(raw, e) : (e && e.message ? e.message : t("tool.ops.parse_failed_check_the_message_format",'解析失败：请检查消息格式')));
        }
      }
      function check() {
        const raw = body.value;
        if (!raw.trim()) { errStat(root, t("tool.ops.message_body_is_empty_enter_content_before_valid",'消息体为空；无法校验，请先填写内容')); body.focus(); return; }
        if (raw.length > 200 * 1024) { errStat(root, t("tool.ops.message_body_exceeds_200kb_split_it_before_valid",'消息体超过 200KB 上限；请拆分后再校验')); return; }
        try {
          if (fmt.value === 'JSON') JSON.parse(raw);
          else if (fmt.value === 'XML') prettyXml(raw);
          okStat(root, fmt.value + t("tool.ops.syntax_ok_verify_business_fields_and_idempotency",' 语法校验通过；请再核对业务字段与幂等键是否齐全'));
        } catch (e) {
          errStat(root, fmt.value === 'JSON' ? jsonColumnError(raw, e) : (e && e.message ? e.message : t("tool.ops.validation_failed",'校验失败')));
        }
      }
      q(root, '[data-a="format"]').onclick = format;
      q(root, '[data-a="check"]').onclick = check;
      q(root, '[data-a="consume"]').onclick = () => {
        if (!formatted) format();
        okStat(root, t("tool.ops.consumer_pseudocode_generated_adapt_ack_nack_and",'消费伪代码已生成；请按实际客户端 SDK 改写 ack/nack 与存储部分'));
      };
      q(root, '[data-a="copy"]').onclick = () => U.copy(formatted || idemOut.textContent);
      q(root, '[data-a="copyFmt"]').onclick = () => U.copy(fmtOut.textContent);
      q(root, '[data-a="copyCode"]').onclick = () => U.copy(idemOut.textContent + '\n\n' + codeOut.textContent);
      q(root, '[data-a="clear"]').onclick = () => {
        fmtOut.textContent = ''; idemOut.textContent = ''; codeOut.textContent = ''; fieldBox.textContent = ''; formatted = '';
        setStat(root, t("tool.ops.output_cleared_paste_the_message_body_again",'已清空输出；请重新粘贴消息体'));
      };
      format();
    }
  });

  // ===================== 7. es-query =====================
  T.register({
    id: 'es-query', name: t("tool.es-query.name",'Elasticsearch Query DSL 模板'), desc: t("tool.es-query.desc",'term/match/range/bool/aggs/highlight 模板与等价 curl'),
    icon: 'ES', tags: ['es', 'elasticsearch', 'dsl', t("tool.es-query.query",'查询'), 'curl', 'search', 'query dsl'], category: 'ops',
    html: U.work({
      title: t("tool.es-query.name_2",'Elasticsearch Query DSL 模板'), desc: t("tool.es-query.uiDesc",'按场景生成 DSL 与等价 curl。仅生成文本，不会发起任何真实请求。'), badge: t("tool.es-query.local_only_offline",'本地运行 · 不联网'),
      bar: '<button class="btn pri" data-a="genDsl">' + t("tool.es-query.generate_dsl",'生成 DSL') + '</button>' + '<button class="btn" data-a="genCurl">' + t("tool.es-query.generate_curl",'生成 curl') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.es-query.copy",'复制') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.es-query.clear",'清空') + '</button>',
      html: '<div class="tabs"><button class="btn" data-tab="term">term</button><button class="btn" data-tab="match">match</button><button class="btn" data-tab="range">range</button>' +
        '<button class="btn" data-tab="bool">bool</button><button class="btn" data-tab="aggs">aggs</button><button class="btn" data-tab="highlight">highlight</button></div>' +
        '<div class="row" style="margin-top:8px">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.es-query.field_name",'字段名') + '</label>' + '<input class="inp" id="field" value="status">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.es-query.value_start_for_range",'值（起始值）') + '</label>' + '<input class="inp" id="val" value="active">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.es-query.end_value_for_range",'结束值（range 用）') + '</label>' + '<input class="inp" id="val2" value="100" placeholder="gte / lte">' + '</div>' + '</div>' +
        '<div class="row" style="margin-top:8px">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.es-query.index_name",'索引名') + '</label>' + '<input class="inp" id="index" value="orders">' + '</div>' +
        '<div class="field" style="flex:2;min-width:0">' + '<label>' + t("tool.es-query.es_endpoint",'ES 地址') + '</label>' + '<input class="inp" id="host" value="http://localhost:9200">' + '</div>' + '</div>' +
        '<div class="hint" style="margin:10px 0">' + t("tool.es-query.range_needs_numbers_or_date_strings_e_g_100_or_2",'range 需要数字或日期字符串（如 100 或 2026-01-01）；值会经 JSON 自动转义，curl 内单引号会按 shell 规则转义。') + '</div>' +
        U.panes({ label: 'OUTPUT · JSON DSL', actions: '<button class="mini" data-a="copyDsl">' + t("tool.es-query.copy_2",'复制') + '</button>', body: '<div class="pane-bd">' + fence('dslOut') + '</div>' },
          { label: t("tool.es-query.output_curl_display_only",'OUTPUT · curl（仅展示）'), actions: '<button class="mini" data-a="copyCurl">' + t("tool.es-query.copy_3",'复制') + '</button>', body: '<div class="pane-bd">' + fence('curlOut') + '</div>' }) +
        '<div class="stat" id="st">' + t("tool.es-query.waiting_to_generate",'等待生成') + '</div>'
    }),
    init(root) {
      const field = q(root, '#field'), val = q(root, '#val'), val2 = q(root, '#val2');
      const index = q(root, '#index'), host = q(root, '#host');
      const dslOut = q(root, '#dslOut'), curlOut = q(root, '#curlOut');
      let current = 'term', dslText = '';
      const tabs = Array.from(root.querySelectorAll('[data-tab]'));
      tabs.forEach(b => {
        b.onclick = () => {
          tabs.forEach(x => { x.className = 'btn'; });
          b.className = 'btn pri'; current = b.getAttribute('data-tab');
          warnStat(root, t("tool.es-query.switched_to",'已切换到 ') + current + t("tool.es-query.template_verify_fields_and_values_then_click_gen",' 模板 → 请核对字段与值后重新点『生成 DSL』'));
        };
      });
      if (tabs[0]) tabs[0].className = 'btn pri';
      function typed(s) {
        if (s === 'true') return true; if (s === 'false') return false; if (s === 'null') return null;
        try { return JSON.parse(s); } catch (_) { return s; }
      }
      function build() {
        const f = field.value.trim(), idx = index.value.trim();
        if (!f) { errStat(root, t("tool.es-query.field_name_is_empty_enter_one_e_g_status_before_",'字段名为空；请填写字段名（如 status）后再生成')); field.focus(); return null; }
        if (!idx) { errStat(root, t("tool.es-query.index_name_is_empty_enter_one_e_g_orders_before_",'索引名为空；请填写索引名（如 orders）后再生成')); index.focus(); return null; }
        const v = typed(val.value);
        if (current === 'range') {
          const a = val.value.trim(), b = val2.value.trim();
          const okDate = s => /^\d{4}-\d{2}-\d{2}([T ][\d:.+-]+)?$/.test(s) || /^\d+$/.test(s);
          if (!okDate(a) || !okDate(b)) {
            errStat(root, t("tool.es-query.range_needs_numbers_or_date_strings_e_g_100_or_2_2",'range 需数字或日期字符串（如 100 或 2026-01-01）；当前值无法识别，请修正后重试'));
            (!okDate(a) ? val : val2).focus(); return null;
          }
        }
        let obj;
        if (current === 'term') obj = { query: { term: { [f]: v } } };
        else if (current === 'match') obj = { query: { match: { [f]: v } } };
        else if (current === 'range') obj = { query: { range: { [f]: { gte: typed(val.value), lte: typed(val2.value) } } } };
        else if (current === 'bool') obj = { query: { bool: { must: [{ match: { [f]: v } }], filter: [{ term: { isDeleted: false } }], should: [{ match: { [f + '.text']: v } }], minimum_should_match: 0 } } };
        else if (current === 'aggs') obj = { size: 0, aggs: { by_field: { terms: { field: f + '.keyword', size: 10 } } } };
        else obj = { query: { match: { [f]: v } }, highlight: { pre_tags: ['<em>'], post_tags: ['</em>'], fields: { [f]: {} } } };
        return { obj: obj, idx: idx };
      }
      function genDsl() {
        const r = build(); if (!r) return;
        dslText = JSON.stringify(r.obj, null, 2);
        dslOut.textContent = dslText;
        okStat(root, current + t("tool.es-query.dsl_generated_text_only_no_real_request_sent",' DSL 已生成；仅生成文本，不发起真实请求'));
      }
      function genCurl() {
        const r = build(); if (!r) return;
        const body = JSON.stringify(r.obj);
        const escaped = body.replace(/'/g, "'\\''");
        const url = host.value.trim().replace(/\/+$/, '') + '/' + r.idx + '/_search';
        curlOut.textContent = 'curl -X POST "' + url + '" -H \'Content-Type: application/json\' -d \'' + escaped + '\'';
        okStat(root, t("tool.es-query.curl_generated_single_quotes_shell_escaped_revie",'curl 已生成（单引号已按 shell 规则转义）；请自行核对后再执行，本页面不发起请求'));
      }
      const dslBtn = q(root, '[data-a="genDsl"]'), curlBtn = q(root, '[data-a="genCurl"]');
      function syncButtons() {
        const empty = !field.value.trim() || !index.value.trim();
        dslBtn.disabled = empty; curlBtn.disabled = empty;
        if (empty) setStat(root, t("tool.es-query.field_or_index_name_is_empty_and_generation_is_d",'字段名或索引名为空，生成按钮已禁用；请填写后再生成'), 'warn');
      }
      field.oninput = syncButtons; index.oninput = syncButtons;
      dslBtn.onclick = genDsl;
      curlBtn.onclick = genCurl;
      q(root, '[data-a="copy"]').onclick = () => U.copy(curlOut.textContent || dslOut.textContent);
      q(root, '[data-a="copyDsl"]').onclick = () => U.copy(dslOut.textContent);
      q(root, '[data-a="copyCurl"]').onclick = () => U.copy(curlOut.textContent);
      q(root, '[data-a="clear"]').onclick = () => { dslOut.textContent = ''; curlOut.textContent = ''; dslText = ''; syncButtons(); setStat(root, t("tool.es-query.output_cleared_generate_again",'已清空输出；请重新生成')); };
      genDsl();
      syncButtons();
    }
  });

  // ===================== 8. port-reference =====================
  const PORTS = [
    [20, 'FTP-Data', 'TCP', '常用', '文件传输数据通道'], [21, 'FTP', 'TCP', '常用', '文件传输控制通道'], [22, 'SSH', 'TCP', '常用', '安全远程登录'],
    [23, 'Telnet', 'TCP', '常用', '明文远程登录（不安全）'], [25, 'SMTP', 'TCP', '常用', '邮件发送'], [53, 'DNS', 'TCP/UDP', '常用', '域名解析'],
    [67, 'DHCP Server', 'UDP', '常用', '动态分配 IP 地址'], [68, 'DHCP Client', 'UDP', '常用', '客户端获取 IP'], [69, 'TFTP', 'UDP', '常用', '简单文件传输'],
    [80, 'HTTP', 'TCP', '常用', '明文网页服务'], [110, 'POP3', 'TCP', '常用', '邮件收取'], [123, 'NTP', 'UDP', '常用', '时间同步'],
    [143, 'IMAP', 'TCP', '常用', '邮件同步'], [161, 'SNMP', 'UDP', '常用', '网络设备管理'], [389, 'LDAP', 'TCP', '常用', '目录服务'],
    [443, 'HTTPS', 'TCP', '常用', '加密网页服务'], [465, 'SMTPS', 'TCP', '常用', '加密邮件发送'], [514, 'Syslog', 'UDP', '常用', '系统日志'],
    [587, 'SMTP Submission', 'TCP', '常用', '邮件提交'], [993, 'IMAPS', 'TCP', '常用', '加密 IMAP'], [995, 'POP3S', 'TCP', '常用', '加密 POP3'],
    [1080, 'SOCKS Proxy', 'TCP', '常用', '通用代理'], [1194, 'OpenVPN', 'UDP', '常用', 'VPN 隧道'], [3389, 'RDP', 'TCP', '常用', 'Windows 远程桌面'],
    [5900, 'VNC', 'TCP', '常用', '远程桌面'], [8080, 'HTTP-Alt', 'TCP', '常用', '常见 Web 备用端口'], [8443, 'HTTPS-Alt', 'TCP', '常用', 'HTTPS 备用端口'],
    [8888, 'HTTP-Alt2', 'TCP', '常用', '管理界面常用端口'], [9000, 'PHP-FPM', 'TCP', '常用', 'FastCGI 默认端口'], [10000, 'Webmin', 'TCP', '常用', '服务器管理面板'],
    [1433, 'SQL Server', 'TCP', '数据库', 'Microsoft SQL Server'], [1521, 'Oracle DB', 'TCP', '数据库', 'Oracle 监听端口'], [1522, 'Oracle DB Alt', 'TCP', '数据库', 'Oracle 备用监听'],
    [2483, 'Oracle SSL', 'TCP', '数据库', 'Oracle 安全监听'], [2484, 'Oracle SSL Alt', 'TCP', '数据库', 'Oracle 安全备用'], [2638, 'Sybase ASE', 'TCP', '数据库', 'Sybase 数据库'],
    [3306, 'MySQL', 'TCP', '数据库', 'MySQL 默认端口'], [3307, 'MySQL Alt', 'TCP', '数据库', 'MySQL 备用实例'], [3308, 'MySQL Multi', 'TCP', '数据库', 'MySQL 多实例'],
    [5432, 'PostgreSQL', 'TCP', '数据库', 'PostgreSQL 默认端口'], [5433, 'PostgreSQL Alt', 'TCP', '数据库', 'PostgreSQL 备用实例'], [5984, 'CouchDB', 'TCP', '数据库', 'CouchDB HTTP API'],
    [6432, 'PgBouncer', 'TCP', '数据库', 'PostgreSQL 连接池'], [9042, 'Cassandra CQL', 'TCP', '数据库', 'Cassandra 查询端口'], [9160, 'Cassandra Thrift', 'TCP', '数据库', 'Cassandra 旧 API'],
    [27017, 'MongoDB', 'TCP', '数据库', 'MongoDB 默认端口'], [27018, 'MongoDB Shard', 'TCP', '数据库', 'MongoDB 分片节点'], [27019, 'MongoDB Config', 'TCP', '数据库', 'MongoDB 配置节点'],
    [28017, 'MongoDB HTTP', 'TCP', '数据库', 'MongoDB 状态页（旧版）'], [50000, 'DB2', 'TCP', '数据库', 'IBM DB2 默认端口'], [15432, 'PostgreSQL Alt2', 'TCP', '数据库', 'PostgreSQL 备用端口'],
    [15672, 'RabbitMQ Mgmt', 'TCP', '中间件', 'RabbitMQ 管理界面'], [5672, 'RabbitMQ AMQP', 'TCP', '中间件', 'AMQP 消息协议'], [6379, 'Redis', 'TCP', '中间件', '缓存 / 数据结构存储'],
    [6380, 'Redis Sentinel', 'TCP', '中间件', 'Redis 哨兵 / 备用实例'], [11211, 'Memcached', 'TCP', '中间件', '内存缓存'], [11212, 'Memcached Alt', 'TCP', '中间件', 'Memcached 备用'],
    [2181, 'ZooKeeper', 'TCP', '中间件', '分布式协调'], [2888, 'ZooKeeper Peer', 'TCP', '中间件', 'ZooKeeper 集群内部通信'], [3888, 'ZooKeeper Election', 'TCP', '中间件', 'ZooKeeper 选举端口'],
    [9092, 'Kafka', 'TCP', '中间件', '消息队列 Broker'], [9093, 'Kafka SSL', 'TCP', '中间件', 'Kafka TLS 监听'], [9094, 'Kafka Internal', 'TCP', '中间件', 'Kafka 内部通信'],
    [9200, 'Elasticsearch', 'TCP', '中间件', 'ES HTTP API'], [9300, 'Elasticsearch Node', 'TCP', '中间件', 'ES 节点间通信'], [1883, 'MQTT', 'TCP', '中间件', 'MQTT 消息协议'],
    [8883, 'MQTT TLS', 'TCP', '中间件', 'MQTT 加密协议'], [61616, 'ActiveMQ', 'TCP', '中间件', 'ActiveMQ 消息端口'], [8161, 'ActiveMQ Web', 'TCP', '中间件', 'ActiveMQ 管理台'],
    [7070, 'OpenMQ', 'TCP', '中间件', 'Java EE 消息服务'], [4222, 'NATS', 'TCP', '中间件', 'NATS 消息系统'], [2375, 'Docker Daemon', 'TCP', '云', 'Docker API（无 TLS，切勿暴露公网）'],
    [2376, 'Docker TLS', 'TCP', '云', 'Docker API（TLS）'], [5000, 'Docker Registry', 'TCP', '云', '容器镜像仓库'], [6443, 'Kubernetes API', 'TCP', '云', 'K8s API Server'],
    [10250, 'Kubelet', 'TCP', '云', 'K8s 节点代理'], [10251, 'kube-scheduler', 'TCP', '云', 'K8s 调度器'], [10252, 'kube-controller', 'TCP', '云', 'K8s 控制器管理器'],
    [10255, 'Kubelet ReadOnly', 'TCP', '云', 'K8s 只读端口（旧版）'], [30000, 'NodePort Range', 'TCP', '云', 'K8s NodePort 起始（至 32767）'], [8500, 'Consul HTTP', 'TCP', '云', '服务发现 HTTP API'],
    [8600, 'Consul DNS', 'UDP', '云', '服务发现 DNS'], [8501, 'Consul HTTPS', 'TCP', '云', 'Consul 加密 API'], [8300, 'Nomad RPC', 'TCP', '云', 'Nomad 调度器 RPC'],
    [4646, 'Nomad HTTP', 'TCP', '云', 'Nomad HTTP API'], [9090, 'Prometheus', 'TCP', '云', '监控指标服务'], [3000, 'Grafana', 'TCP', '云', '监控可视化面板'],
    [5601, 'Kibana', 'TCP', '云', 'Elasticsearch 可视化'], [9001, 'Supervisor', 'TCP', '云', '进程管理 Web 界面'], [8086, 'InfluxDB', 'TCP', '云', '时序数据库 HTTP API'],
    [10809, 'gRPC', 'TCP', '常用', 'gRPC 常见调试端口'], [8000, 'HTTP Dev', 'TCP', '常用', '开发服务器常用端口'], [3001, 'Node Dev', 'TCP', '常用', 'Node.js 开发服务常用端口']
  ];
  T.register({
    id: 'port-reference', name: t("tool.port-reference.name",'端口与服务速查'), desc: t("tool.port-reference.desc",'端口 ↔ 服务名 ↔ 说明反查，80+ 条静态表'),
    icon: 'PT', tags: [t("tool.port-reference.port",'端口'), 'port', '80', '3306', '22', '443', t("tool.port-reference.reference",'速查'), 'ports', 'service'], category: 'ops',
    html: U.work({
      title: t("tool.port-reference.name_2",'端口与服务速查'), desc: t("tool.port-reference.uiDesc",'内置 90+ 条常用端口，支持端口 / 服务 / 说明关键字过滤与分类筛选。仅静态展示。'), badge: t("tool.port-reference.local_only_static_data",'本地运行 · 静态'),
      bar: '<button class="btn pri" data-a="copyPorts">' + t("tool.port-reference.copy_current_port_list",'复制当前端口列表') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.port-reference.clear_search",'清空搜索') + '</button>',
      html: '<div class="row">' + '<div class="tabs">' + '<button class="btn" ' + t("tool.port-reference.all",'全部') + '">' + t("tool.port-reference.all_2",'全部') + '</button>' + '<button class="btn" ' + t("tool.port-reference.common",'常用') + '">' + t("tool.port-reference.common_2",'常用') + '</button>' + '<button class="btn" ' + t("tool.port-reference.database",'数据库') + '">' + t("tool.port-reference.database_2",'数据库') + '</button>' + '<button class="btn" ' + t("tool.port-reference.middleware",'中间件') + '">' + t("tool.port-reference.middleware_2",'中间件') + '</button>' + '<button class="btn" ' + t("tool.port-reference.cloud",'云') + '">' + t("tool.port-reference.cloud_2",'云') + '</button>' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.port-reference.search_port_service_description",'搜索（端口 / 服务 / 说明）') + '</label>' + '<input class="inp" id="psearch" ' + t("tool.port-reference.e_g_3306_redis_database",'如 3306 / redis / 数据库') + '">' + '</div>' + '</div>' +
        '<div class="hint" style="margin:10px 0">' + t("tool.port-reference.all_services_sharing_a_port_are_listed_click_a_p",'同一端口对应多个服务时会全部列出；点击端口单元格可复制端口号。') + '</div>' +
        '<div id="portBox">' + '</div>' + '<div class="stat" id="st">' + t("tool.port-reference.waiting_to_filter",'等待筛选') + '</div>'
    }),
    init(root) {
      const search = q(root, '#psearch'), box = q(root, '#portBox');
      let cat = t("tool.port-reference.all_3",'全部');
      const btns = Array.from(root.querySelectorAll('[data-pcat]'));
      function render() {
        const kw = search.value.trim().toLowerCase();
        const rows = PORTS.filter(p => (cat === t("tool.port-reference.all_4",'全部') || p[3] === cat) &&
          (!kw || (p[0] + ' ' + p[1] + ' ' + p[3] + ' ' + p[4]).toLowerCase().indexOf(kw) >= 0));
        if (!rows.length) {
          box.textContent = '';
          box.appendChild(U.dom('div', 'hint', t("tool.port-reference.port_or_service_not_found_try_22_80_3306_redis_o",'未收录该端口或服务；请试试 22 / 80 / 3306 / redis，或切换分类。')));
          setStat(root, t("tool.port-reference.no_match_under_current_filters_try_another_keywo",'当前条件下没有匹配结果；请更换关键词或选择「全部」分类'), 'warn');
          return;
        }
        mount(box, U.table([t("tool.port-reference.port_2",'端口'), t("tool.port-reference.service",'服务'), t("tool.port-reference.protocol",'协议'), t("tool.port-reference.category",'分类'), t("tool.port-reference.description",'说明')], rows.map(r => [String(r[0]), r[1], r[2], r[3], r[4]])));
        Array.from(box.querySelectorAll('tbody tr td:first-child')).forEach(td => {
          td.title = t("tool.port-reference.click_to_copy_the_port_number",'点击复制端口号'); td.style.cursor = 'pointer';
          td.onclick = () => { U.copy(td.textContent); okStat(root, t("tool.port-reference.copied_port",'已复制端口 ') + td.textContent + t("tool.port-reference.static_data_verify_against_your_environment",'；静态数据请以实际环境为准')); };
        });
        okStat(root, t("tool.port-reference.total",'共 ') + rows.length + t("tool.port-reference.results_table_has",' 条结果（表内共 ') + PORTS.length + t("tool.port-reference.entries_port_usage_varies_by_environment",' 条）；端口占用因环境而异，请以实际为准'));
      }
      btns.forEach(b => {
        b.onclick = () => {
          btns.forEach(x => { x.className = 'btn'; });
          b.className = 'btn pri'; cat = b.getAttribute('data-pcat'); render();
        };
      });
      if (btns[0]) btns[0].className = 'btn pri';
      search.oninput = render;
      q(root, '[data-a="copyPorts"]').onclick = () => {
        const kw = search.value.trim().toLowerCase();
        const rows = PORTS.filter(p => (cat === t("tool.port-reference.all_5",'全部') || p[3] === cat) && (!kw || (p[0] + ' ' + p[1] + ' ' + p[3] + ' ' + p[4]).toLowerCase().indexOf(kw) >= 0));
        if (!rows.length) { errStat(root, t("tool.port-reference.no_ports_to_copy_adjust_the_filter_first",'当前没有可复制的端口；请先调整筛选条件')); return; }
        U.copy(Array.from(new Set(rows.map(r => String(r[0])))).join('\n'));
        okStat(root, t("tool.port-reference.copied",'已复制 ') + rows.length + t("tool.port-reference.ports_deduplicated",' 条端口（去重后）'));
      };
      q(root, '[data-a="clear"]').onclick = () => { search.value = ''; cat = t("tool.port-reference.all_6",'全部'); btns.forEach((x, i) => { x.className = i === 0 ? 'btn pri' : 'btn'; }); render(); };
      render();
    }
  });

  // ===================== 9. env-check =====================
  T.register({
    id: 'env-check', name: t("tool.env-check.name",'.env 格式校验'), desc: t("tool.env-check.desc",'校验 .env 并生成脱敏 .env.example'),
    icon: 'EV', tags: ['env', t("tool.env-check.environment_variable",'环境变量'), t("tool.env-check.secret",'密钥'), 'dotenv', '.env.example', 'secrets', 'environment'], category: 'ops',
    html: U.work({
      title: t("tool.env-check.name_2",'.env 格式校验'), desc: t("tool.env-check.uiDesc",'逐行校验 KEY=VALUE、检测重复键与疑似密钥，并生成脱敏 .env.example。不要提交真实 .env 到仓库。'), badge: t("tool.env-check.local_only_no_upload",'本地运行 · 不上传'),
      bar: '<button class="btn pri" data-a="check">' + t("tool.env-check.check",'校验') + '</button>' + '<button class="btn" data-a="example">' + t("tool.env-check.generate_env_example",'生成 .env.example') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.env-check.copy",'复制') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.env-check.clear",'清空') + '</button>',
      html: '<div class="row">' + '<label class="chk">' + '<input type="checkbox" id="dup" checked>' + t("tool.env-check.detect_duplicate_keys",' 检测重复键') + '</label>' + '<label class="chk">' + '<input type="checkbox" id="secret" checked>' + t("tool.env-check.detect_suspected_secrets",' 检测疑似密钥') + '</label>' + '</div>' +
        '<div class="field" style="margin-top:8px">' + '<label>' + t("tool.env-check.env_content_max_2000_lines_200kb",'.env 内容（上限 2000 行，最多 200KB）') + '</label>' + '<textarea class="ta" id="env" rows="8" spellcheck="false">' + 'APP_ENV=prod\nDB_HOST=127.0.0.1\nDB_PASSWORD=sup3rs3cret\nAPI_TOKEN=abcd1234\nTZ=Asia/Shanghai' + '</textarea>' + '</div>' +
        '<div class="hint" style="margin:8px 0">' + t("tool.env-check.rules_key_must_match_a_z_a_z0_9_inside_values_is",'规则：KEY 需匹配 ^[A-Z_][A-Z0-9_]*=；值中的 = 原样保留；# 注释与空行跳过。不要提交真实 .env 到仓库。') + '</div>' +
        U.panes({ label: t("tool.env-check.output_line_by_line_check",'OUTPUT · 逐行校验'), actions: '<button class="mini" data-a="copyTbl">' + t("tool.env-check.copy_issue_lines",'复制问题行') + '</button>', body: '<div class="pane-bd"><div id="envBox"></div></div>' },
          { label: t("tool.env-check.output_env_example_masked",'OUTPUT · .env.example（脱敏）'), actions: '<button class="mini" data-a="copyEx">' + t("tool.env-check.copy_2",'复制') + '</button>', body: '<div class="pane-bd">' + U.area('exOut', t("tool.env-check.generated_result",'生成后显示…')) + '</div>' }) +
        '<div class="stat" id="st">' + t("tool.env-check.waiting_to_check",'等待校验') + '</div>'
    }),
    init(root) {
      const envTa = q(root, '#env'), dup = q(root, '#dup'), secret = q(root, '#secret');
      const box = q(root, '#envBox'), exOut = q(root, '#exOut');
      let issuesText = '';
      const SECRET_RE = /PASSWORD|SECRET|TOKEN|KEY|CREDENTIAL/i;
      function parse() {
        const lines = linesOf(envTa.value);
        if (lines.length > 2000) { errStat(root, t("tool.env-check.exceeds_the_2000_line_limit_current",'超过 2000 行上限（当前 ') + lines.length + t("tool.env-check.lines_split_the_file_before_validating",' 行）；请拆分文件再校验')); envTa.focus(); return null; }
        if (envTa.value.length > 200 * 1024) { errStat(root, t("tool.env-check.content_exceeds_200kb_split_the_file_and_retry",'内容超过 200KB 上限；请拆分文件后重试')); envTa.focus(); return null; }
        const parsed = [], issues = [], seen = {};
        lines.forEach((line, idx) => {
          const no = idx + 1, raw = line.trim();
          if (!raw || raw[0] === '#') { parsed.push({ no: no, key: '', value: '', skip: true, masked: false, issue: '' }); return; }
          const eq = raw.indexOf('=');
          const key = eq < 0 ? '' : raw.slice(0, eq);
          if (eq < 0 || !/^[A-Z_][A-Z0-9_]*$/.test(key)) {
            const issue = t("tool.env-check.invalid_format_expected_key_value_key_starts_wit",'格式错误：应为 KEY=VALUE，KEY 以大写字母或下划线开头（当前行无法解析）');
            issues.push(t("tool.env-check.line_2",'第 ') + no + t("tool.env-check.line",' 行：') + issue + t("tool.env-check.raw",'；原文：') + raw);
            parsed.push({ no: no, key: key || t("tool.env-check.invalid",'（无效）'), value: raw, skip: false, masked: false, issue: issue });
            return;
          }
          const value = raw.slice(eq + 1); // 值中的 = 原样保留
          let issue = '';
          if (/\s/.test(value) && !/^["'].*["']$/.test(value.trim())) issue = t("tool.env-check.value_contains_spaces_without_quotes_wrap_it_in_",'值含空格但缺少引号，建议加双引号');
          if (dup.checked && Object.prototype.hasOwnProperty.call(seen, key)) {
            issue += (issue ? '；' : '') + t("tool.env-check.duplicate_key_first_seen_on_line",'重复键（首次在第 ') + seen[key] + t("tool.env-check.lines",' 行）');
          } else seen[key] = no;
          const isSecret = secret.checked && SECRET_RE.test(key);
          if (isSecret) issue += (issue ? '；' : '') + t("tool.env-check.suspected_secret_masked",'疑似密钥，已脱敏');
          if (issue) issues.push(t("tool.env-check.line_4",'第 ') + no + t("tool.env-check.line_3",' 行：') + issue + t("tool.env-check.key",'；键：') + key);
          parsed.push({ no: no, key: key, value: value, skip: false, masked: isSecret, issue: issue });
        });
        return { parsed: parsed, issues: issues };
      }
      function check() {
        const r = parse(); if (!r) return;
        const rows = r.parsed.map(p => [
          String(p.no), p.skip ? t("tool.env-check.comment_blank",'（注释/空行）') : p.key,
          p.skip ? '—' : (p.masked ? '******' : p.value),
          p.issue || (p.skip ? t("tool.env-check.skipped",'跳过') : 'OK')
        ]);
        mount(box, U.table([t("tool.env-check.line_5",'行号'), t("tool.env-check.key_2",'键'), t("tool.env-check.value_masked",'值（脱敏）'), t("tool.env-check.issue",'问题')], rows));
        issuesText = r.issues.join('\n');
        if (r.issues.length) warnStat(root, t("tool.env-check.found",'共发现 ') + r.issues.length + t("tool.env-check.issue_s_marked_per_line_validation_continued_fix",' 处问题（已逐行标注，未中断校验）；请修正后再生成 .env.example'));
        else okStat(root, t("tool.env-check.validation_passed",'校验通过：') + r.parsed.filter(p => !p.skip).length + t("tool.env-check.valid_key_s_no_format_duplicate_secret_issues_ne",' 个有效键，无格式/重复/密钥问题；仍请勿提交真实 .env'));
      }
      function example() {
        const r = parse(); if (!r) return;
        const out = [t("tool.env-check.env_example_generated_by_env_check_review_before",'# .env.example — 由 env-check 生成，请核对后提交'), t("tool.env-check.never_commit_a_real_env_keep_real_values_local",'# 不要提交真实 .env 到仓库；真实值请本地保留')];
        r.parsed.forEach(p => {
          if (p.skip) return;
          out.push(p.key + '=' + (p.masked ? '******' : p.value));
        });
        exOut.value = out.join('\n');
        okStat(root, t("tool.env-check.masked_env_example_generated_suspected_secrets_r",'已生成脱敏 .env.example；疑似密钥已替换为 ******，请人工确认后再提交'));
      }
      q(root, '[data-a="check"]').onclick = check;
      q(root, '[data-a="example"]').onclick = example;
      q(root, '[data-a="copy"]').onclick = () => U.copy(exOut.value);
      q(root, '[data-a="copyEx"]').onclick = () => U.copy(exOut.value);
      q(root, '[data-a="copyTbl"]').onclick = () => {
        if (issuesText) U.copy(issuesText);
        else warnStat(root, t("tool.env-check.no_issue_lines_to_copy_click_check_and_fix_them_",'当前没有待复制的问题行；请先点『校验』并修正问题'));
      };
      q(root, '[data-a="clear"]').onclick = () => { box.textContent = ''; exOut.value = ''; issuesText = ''; setStat(root, t("tool.env-check.output_cleared_paste_env_content_again",'已清空输出；请重新粘贴 .env 内容')); };
      check();
    }
  });

  // ===================== 10. nginx-snippet =====================
  T.register({
    id: 'nginx-snippet', name: t("tool.nginx-snippet.name",'Nginx 配置片段生成'), desc: t("tool.nginx-snippet.desc",'静态站 / 反代 / SPA fallback / Gzip / HTTPS 片段'),
    icon: 'NG', tags: ['nginx', t("tool.nginx-snippet.reverse_proxy",'反向代理'), 'spa', 'gzip', 'https', t("tool.nginx-snippet.config_snippet",'配置片段'), 'reverse proxy', 'spa fallback'], category: 'ops',
    html: U.work({
      title: t("tool.nginx-snippet.name_2",'Nginx 配置片段生成'), desc: t("tool.nginx-snippet.uiDesc",'按场景生成 nginx 配置文本。仅生成片段，不校验 nginx 语法，请使用 nginx -t 验证后再加载。'), badge: t("tool.nginx-snippet.local_only_syntax_not_checked",'本地运行 · 不校验语法'),
      bar: '<button class="btn pri" data-a="gen">' + t("tool.nginx-snippet.generate_config",'生成配置') + '</button>' + '<button class="btn" data-a="copy">' + t("tool.nginx-snippet.copy",'复制') + '</button>' + '<button class="btn danger" data-a="clear">' + t("tool.nginx-snippet.clear",'清空') + '</button>',
      html: '<div class="row">' + '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.nginx-snippet.scenario",'场景') + '</label>' + '<select class="sel" id="scene">' +
        '<option value="static">' + t("tool.nginx-snippet.static_site",'静态站') + '</option>' + '<option value="proxy">' + t("tool.nginx-snippet.reverse_proxy_2",'反向代理') + '</option>' + '<option value="spa">' + 'SPA fallback' + '</option>' + '<option value="gzip">' + 'Gzip' + '</option>' + '<option value="https">' + 'HTTPS' + '</option>' + '</select>' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.nginx-snippet.domain",'域名') + '</label>' + '<input class="inp" id="domain" value="example.com">' + '</div>' +
        '<div class="field" style="flex:1;min-width:0">' + '<label>' + t("tool.nginx-snippet.root_path",'root 路径') + '</label>' + '<input class="inp" id="root" value="/var/www/html">' + '</div>' +
        '<div class="field" style="flex:2;min-width:0">' + '<label>' + t("tool.nginx-snippet.upstream_address_for_reverse_proxy",'上游地址（反代用）') + '</label>' + '<input class="inp" id="upstream" value="http://127.0.0.1:8080">' + '</div>' + '</div>' +
        U.panes({ label: t("tool.nginx-snippet.output_nginx_config",'OUTPUT · nginx 配置'), actions: '<button class="mini" data-a="copyCfg">' + t("tool.nginx-snippet.copy_2",'复制') + '</button>', body: '<div class="pane-bd">' + fence('cfgOut') + '</div>' },
          { label: t("tool.nginx-snippet.output_notes",'OUTPUT · 使用说明'), body: '<div class="pane-bd">' + fence('noteOut') + '</div>' }) +
        '<div class="stat" id="st">' + t("tool.nginx-snippet.waiting_to_generate",'等待生成') + '</div>'
    }),
    init(root) {
      const scene = q(root, '#scene'), domain = q(root, '#domain'), rootPath = q(root, '#root'), upstream = q(root, '#upstream');
      const cfgOut = q(root, '#cfgOut'), noteOut = q(root, '#noteOut');
      const noExec = t("tool.nginx-snippet.note_this_tool_only_generates_config_text_it_doe",'说明：本工具仅生成配置文本，不校验 nginx 语法、不加载配置。请使用 nginx -t 验证后再 reload。');
      function gen() {
        let d = domain.value.trim(), notes = [], domainEmpty = false;
        if (!d) { d = 'example.com'; domainEmpty = true; notes.push(t("tool.nginx-snippet.domain_was_empty_example_com_used_as_placeholder",'域名为空，已用 example.com 占位，请替换为实际域名')); }
        const r = rootPath.value.trim() || '/var/www/html';
        const s = scene.value;
        let cfg = '';
        if (s === 'static') {
          cfg = 'server {\n    listen 80;\n    server_name ' + d + ';\n    root ' + r + ';\n    index index.html index.htm;\n\n    location / {\n        try_files $uri $uri/ =404;\n    }\n}';
          notes.push(t("tool.nginx-snippet.static_files_live_in",'静态资源放在 ') + r + t("tool.nginx-snippet.ensure_nginx_process_can_read_it",'，确认 nginx 进程有读取权限'));
        } else if (s === 'proxy') {
          const up = upstream.value.trim();
          if (!/^(https?:\/\/|[\w.-]+:\d+$)/.test(up)) {
            errStat(root, t("tool.nginx-snippet.upstream_address",'上游地址「') + (up || t("tool.nginx-snippet.empty",'空')) + t("tool.nginx-snippet.is_invalid_include_a_scheme_e_g_http_127_0_0_1_8",'」格式错误；需含协议（如 http://127.0.0.1:8080）或 host:port，请修正后再生成'));
            upstream.focus(); return;
          }
          cfg = 'server {\n    listen 80;\n    server_name ' + d + ';\n\n    location / {\n        proxy_pass ' + up + ';\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n    }\n}';
          notes.push(t("tool.nginx-snippet.ensure_upstream",'确认上游 ') + up + t("tool.nginx-snippet.reachable_add_proxy_read_timeout_as_needed",' 可达；按需增加 proxy_read_timeout'));
        } else if (s === 'spa') {
          cfg = 'server {\n    listen 80;\n    server_name ' + d + ';\n    root ' + r + ';\n    index index.html;\n\n    location / {\n        try_files $uri $uri/ /index.html;\n    }\n}';
          notes.push(t("tool.nginx-snippet.spa_routes_fall_back_to_index_html_static_404s_a",'前端路由刷新回退到 index.html；静态资源 404 也会回退，按需加 location ~* \\.(js|css)$'));
        } else if (s === 'gzip') {
          cfg = t("tool.nginx-snippet.put_inside_an_http_or_server_block_gzip_on_gzip_",'# 放到 http 或 server 块中\ngzip on;\ngzip_vary on;\ngzip_comp_level 6;\ngzip_min_length 1024;\ngzip_types text/plain text/css application/json application/javascript application/xml image/svg+xml;');
          notes.push(t("tool.nginx-snippet.compressed_types_exclude_images_fonts_usually_al",'已压缩类型不含图片/字体（通常已压缩）；按需补充'));
        } else {
          cfg = 'server {\n    listen 443 ssl;\n    server_name ' + d + t("tool.nginx-snippet.certificate_paths_fill_in_your_own_ssl_certifica",';\n    # 证书路径请按实际填写\n    ssl_certificate /path/to/fullchain.pem;\n    ssl_certificate_key /path/to/privkey.pem;\n    root ') + r + ';\n\n    location / {\n        try_files $uri $uri/ =404;\n    }\n}\n\nserver {\n    listen 80;\n    server_name ' + d + ';\n    return 301 https://$host$request_uri;\n}';
          notes.push(t("tool.nginx-snippet.https_skeleton_fill_in_real_certificate_paths_ad",'HTTPS 骨架：证书路径请按实际填写；建议补充 TLS 版本与 cipher 配置'));
        }
        cfgOut.textContent = cfg;
        noteOut.textContent = noExec + '\n\n' + notes.map((n, i) => (i + 1) + '. ' + n).join('\n');
        if (domainEmpty) warnStat(root, t("tool.nginx-snippet.generated",'已生成 ') + s + t("tool.nginx-snippet.snippet_domain_empty_so_example_com_was_used_rep",' 片段；域名为空已用 example.com 占位，请替换后再用；不校验 nginx 语法'));
        else okStat(root, t("tool.nginx-snippet.generated_2",'已生成 ') + s + t("tool.nginx-snippet.config_snippet_run_nginx_t_before_loading",' 配置片段；请用 nginx -t 校验语法后再加载'));
      }
      q(root, '[data-a="gen"]').onclick = gen;
      q(root, '[data-a="copy"]').onclick = () => U.copy(cfgOut.textContent);
      q(root, '[data-a="copyCfg"]').onclick = () => U.copy(cfgOut.textContent);
      q(root, '[data-a="clear"]').onclick = () => { cfgOut.textContent = ''; noteOut.textContent = ''; setStat(root, t("tool.nginx-snippet.cleared_generate_the_config_snippet_again",'已清空；请重新生成配置片段')); };
      gen();
    }
  });
})();
