costumes "assets/blank.svg";

var cam_x = 0;
var cam_y = 28;
var cam_z = -180;
var cam_yaw = 0;
var cam_pitch = -4;

var p_x = 0;
var p_y = 0;
var p_z = -180;
var p_vx = 0;
var p_vy = 0;
var p_vz = 0;
var p_ground = 0;
var p_noclip = 0;
var bob_t = 0;

var cam_sy = 0;
var cam_cy = 1;
var cam_sp = 0;
var cam_cp = 1;

var last_t = 0;
var dt = 0.016;
var fps_val = 60;
var fps_acc = 0;
var fps_cnt = 0;

var is_mob = 0;
var manual_ctrl = 0;
var hover_cnt = 0;
var prev_mx = 0;
var prev_my = 0;
var was_md = 0;
var look_lock = 0;
var l_prev = 0;
var v_prev = 0;
var drag_mode = 0;
var joy_dx = 0;
var joy_dy = 0;
var btn_jump = 0;

list w_cx;
list w_cy;
list w_cz;
list w_hx;
list w_hy;
list w_hz;
list w_c1;
list w_c2;
list w_c3;
list w_edge;
list w_type;

list f_start;
list f_cnt;
list f_dist;
list f_col;
list f_edge;
list f_type;
list f_ord;
list v_sx;
list v_sy;

list qx;
list qy;
list qz;
list px_buf;
list py_buf;
list pz_buf;
list sx_tmp;
list sy_tmp;
